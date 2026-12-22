const $ = (s) => document.getElementById(s),
  cv = $("screen"),
  c = cv.getContext("2d"),
  box = $("box");
let W = 960;
function resize() {
  W = innerWidth <= innerHeight ? 540 : 960;
  cv.width = W * 2;
  c.scale(2, 2);
}
onresize = resize;
resize();
const worlds = ["Bosque del ocaso", "Cumbres de hielo", "Santuario lunar"];
const colors = [
  [
    "#48358f",
    "#dc6597",
    "#ffb679",
    "#ffebac",
    "#ac5180",
    "#673669",
    "#253251",
    "#0a1730",
    "#ffcf7e",
    "#ae5146",
  ],
  [
    "#153365",
    "#3688ac",
    "#a3e6ee",
    "#edfffc",
    "#6095bb",
    "#345887",
    "#222f5c",
    "#111d3d",
    "#abfffa",
    "#3abcca",
  ],
  [
    "#171043",
    "#6b409d",
    "#ed86b8",
    "#ffe0ee",
    "#82439f",
    "#522c77",
    "#2e1d53",
    "#140e30",
    "#ffa2df",
    "#da60fa",
  ],
];
let stage = 0,
  p,
  platforms,
  foes,
  stars,
  gates,
  checkpoint,
  health,
  cam,
  t = 0,
  particles = [],
  notice = "",
  until = 0,
  started = false,
  keys = {},
  jumpTime = 0,
  grace = 0,
  inv = 0,
  shake = 0,
  mode = "",
  audio,
  beat = 0,
  mute = false;
function note(n, d = 0.2, v = 0.08, w = "triangle", delay = 0) {
  if (!audio || mute) return;
  const a = audio.currentTime + delay,
    o = audio.createOscillator(),
    gain = audio.createGain();
  o.type = w;
  o.frequency.value = 440 * 2 ** ((n - 69) / 12);
  gain.gain.setValueAtTime(0.0001, a);
  gain.gain.exponentialRampToValueAtTime(v, a + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, a + d);
  o.connect(gain).connect(audio.destination);
  o.start(a);
  o.stop(a + d);
}
function wake() {
  if (!audio && window.AudioContext) audio = new AudioContext();
  audio?.resume();
}
setInterval(() => {
  if (!audio || document.hidden || mute) return;
  let base = [57, 62, 60][stage] + [0, -5, 3, -2][Math.floor(beat / 16) % 4];
  if (beat % 8 === 0) {
    note(base - 12, 1.65, 0.13);
    note(base + 7, 1.4, 0.045, "sine");
  }
  if (beat % 2 === 0 || beat % 7 === 0)
    note(
      base +
        [0, 3, 7, 10, 14, 12, 10, 7, 3, 7, 12, 15, 14, 10, 7, 3][beat % 16],
      0.72,
      0.048,
      "sine",
    );
  beat++;
}, 155);
function say(s) {
  notice = tr(s);
  until = t + 2.6;
}
function seeded(n, salt = 0) {
  let x = (book.seed + Math.imul(n + 1, 0x9e3779b1) + Math.imul(salt + stage * 17, 0x85ebca6b)) >>> 0;
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad);
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
  return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
}
function load(i) {
  box.close();
  stage = i;
  shots = [];
  lumen = 0;
  pulseLeft = pulseWait = 0;
  dashLeft = cooldown = fireWait = 0;
  boss = null;
  health = 3;
  cam = 0;
  started = false;
  inv = 0;
  until = 0;
  particles = [];
  beat = 0;
  // Cada terna define el inicio, la altura de la superficie y el ancho.
  platforms = [
    [
      [-100, 410, 460],
      [445, 350, 185],
      [716, 406, 400],
      [1480, 406, 215],
      [1780, 335, 200],
      [2060, 390, 350],
      [2480, 240, 240],
      [2810, 310, 180],
      [3070, 395, 410],
    ],
    [
      [-100, 400, 390],
      [370, 325, 155],
      [605, 375, 185],
      [880, 310, 405],
      [1370, 375, 240],
      [1690, 310, 170],
      [1950, 385, 335],
      [2650, 385, 235],
      [2970, 310, 155],
      [3220, 390, 260],
    ],
    [
      [-100, 405, 340],
      [330, 330, 150],
      [560, 405, 155],
      [810, 360, 340],
      [1220, 210, 210],
      [1520, 280, 202],
      [1810, 350, 200],
      [2100, 425, 190],
      [2380, 350, 170],
      [2620, 285, 190],
      [2890, 365, 203],
      [3180, 300, 300],
    ],
  ][i].map(([x, y, w]) => ({ x, y, w }));
  let indexes = [
    [2, 5],
    [3, 6],
    [3, 8],
  ][i];
  gates = indexes.map((k, j) => {
    let a = platforms[k];
    return { x: a.x + a.w - 100, y: a.y, id: 2 * i + j, on: false };
  });
  const moving = [
    [],
    [{ index: 5, axis: "y", range: 30, speed: 1.25 }],
    [
      { index: 5, axis: "x", range: 38, speed: 1.1 },
      { index: 9, axis: "y", range: 34, speed: 1.4 },
    ],
  ][i];
  for (const m of moving) {
    const a = platforms[m.index];
    Object.assign(a, { ...m, baseX: a.x, baseY: a.y, offset: 0, oldX: a.x, oldY: a.y });
    a.phase = seeded(m.index, 61) * Math.PI * 2;
  }
  stars = platforms.slice(1).map((a, j) => {
    const spread = Math.min(a.w * 0.2, 45);
    const offset = a.w * 0.5 + (seeded(j, 73) * 2 - 1) * spread;
    const height = 48 + Math.round(seeded(j, 91) * 28);
    return { x: a.x + offset, y: a.y - height, offset, height, platform: a, taken: false };
  });
  const foeSets = [
    [[2, 0], [4, 1], [7, 0]],
    [[2, 1], [4, 0], [5, 1], [8, 2]],
    [[2, 2], [5, 1], [6, 0], [9, 1], [10, 2]],
  ];
  foes = foeSets[i].map(([k, type], j) => ({
    a: platforms[k],
    type,
    phase: seeded(j, 107) * Math.PI * 2,
    speed: 0.82 + seeded(j, 119) * 0.42,
    hp: type === 2 ? 2 : 1,
    hit: 0,
    dead: false,
  }));
  for (const f of foes) {
    f.x = f.a.x + f.a.w / 2;
    f.y = f.a.y - (f.type === 1 ? 52 : 18);
  }
  checkpoint = { x: 100, y: platforms[0].y };
  respawn();
}
function respawn() {
  shots = [];
  dashLeft = 0;
  airJump = true;
  p = { ...checkpoint, vx: 0, vy: 0, face: 1, floor: true, ground: null };
  p.ground = platforms.find((a) => p.y === a.y && p.x >= a.x - 9 && p.x <= a.x + a.w + 9) || null;
  jumpTime = 0;
  grace = 0.1;
  cam = Math.max(0, Math.min(3480 - W, p.x - W * 0.32));
}
function hurt() {
  if (inv > 0 && p.y <= 558) return;
  if (!book.assist) health--;
  shake = 0.23;
  note(41, 0.42, 0.12, "sawtooth");
  respawn();
  inv = 1.6;
  if (!health) {
    mode = "lost";
    panel(
      "Sin vidas",
      "<p>Vuelve a intentarlo desde la última terminal activada.</p>",
      [
        [
          "Reintentar",
          () => {
            health = 3;
            box.close();
          },
        ],
        ["Reiniciar nivel", () => begin(stage)],
      ],
    );
  }
}
function count() {
  return stars.filter((a) => a.taken).length;
}
function defeatFoe(f) {
  if (f.dead) return;
  f.dead = true;
  charge(1);
  burst(f.x, f.y, f.type === 1 ? "#ffd56d" : "#ff7188");
  note(45);
}
function strikeFoe(f, strong = false) {
  if (f.dead || f.hit > 0) return false;
  f.hit = 0.2;
  f.hp -= strong ? f.hp : 1;
  if (f.hp <= 0) defeatFoe(f);
  else {
    burst(f.x, f.y, "#c5a1ff");
    note(49, 0.12);
    say("Caparazón agrietado · golpéala otra vez");
  }
  return true;
}
function pulseBlast() {
  if (!has(4)) {
    say("Pulso de Brizna · disponible en el capítulo 3");
    return;
  }
  if (lumen < 3 || pulseWait > 0) {
    say("Reúne tres cargas de luz");
    return;
  }
  charge(-3);
  pulseLeft = 0.48;
  pulseWait = 0.8;
  inv = Math.max(inv, 0.7);
  burst(p.x, p.y - 28, "#fff0a6");
  [64, 71, 76, 83].forEach((n, i) => note(n, 0.5, 0.1, "sine", i * 0.04));
  if (boss) {
    if (Math.abs(boss.x - p.x) < 430) damageBoss(1);
  } else {
    for (const f of foes)
      if (!f.dead && Math.hypot(f.x - p.x, f.y - p.y + 25) < 225) strikeFoe(f, true);
  }
}
function burst(x, y, color) {
  for (let i = 0; i < (book.reduced ? 5 : 18); i++)
    particles.push({
      x,
      y,
      color,
      vx: Math.random() * 240 - 120,
      vy: -Math.random() * 200,
      life: 0.55,
    });
}
function movePlatforms() {
  for (const a of platforms) {
    if (!a.axis) continue;
    a.oldX = a.x;
    a.oldY = a.y;
    const next = a["base" + a.axis.toUpperCase()] + Math.sin(t * a.speed + a.phase) * a.range - (a.axis === "y" ? a.range : 0);
    a[a.axis] = next;
    if (p.floor && p.ground === a) {
      p.x += a.x - a.oldX;
      p.y += a.y - a.oldY;
    }
  }
  for (const s of stars)
    if (s.platform.axis) {
      s.x = s.platform.x + s.offset;
      s.y = s.platform.y - s.height;
    }
}
function step(dt) {
  if (box.open) return;
  t += dt;
  inv -= dt;
  shake -= dt;
  pulseLeft = Math.max(0, pulseLeft - dt);
  pulseWait = Math.max(0, pulseWait - dt);
  for (const a of particles) {
    a.life -= dt;
    a.x += dt * a.vx;
    a.y += dt * a.vy;
    a.vy += dt * 460;
  }
  particles = particles.filter((a) => a.life > 0);
  for (const f of foes) {
    f.hit = Math.max(0, f.hit - dt);
    const range = f.type === 1 ? 0.24 : f.type === 2 ? 0.2 : 0.32;
    f.x = f.a.x + f.a.w * (0.5 + range * Math.sin(f.phase + t * 1.65 * f.speed));
    f.y = f.a.y - (f.type === 1 ? 52 + Math.sin(t * 2.6 * f.speed + f.phase) * 17 : 18);
  }
  if (!started) return;
  if (boss) {
    battleStep(dt);
    return;
  }
  movePlatforms();
  powers(dt);
  let dir =
    Number(!!(keys.d || keys.arrowright)) -
    Number(!!(keys.a || keys.arrowleft));
  if (dir) p.face = dir;
  p.vx += (dir * 270 - p.vx) * Math.min(1, dt * 22);
  if (p.floor) grace = 0.105;
  else grace -= dt;
  if (p.floor) airJump = true;
  if (jumpTime > 0 && (grace > 0 || (airJump && has(1)))) {
    if (grace <= 0) {
      airJump = false;
      burst(p.x, p.y, "#84e9ff");
    }
    const high = gates.some((g) => g.on && [1, 4].includes(g.id));
    p.vy = -Math.sqrt(2 * 1540 * (high ? 182 : 117));
    jumpTime = grace = 0;
    p.floor = false;
    note(67, 0.13);
    note(74, 0.14, 0.07, "sine", 0.06);
  }
  jumpTime -= dt;
  const old = p.y;
  p.x = Math.max(
    16,
    Math.min(3450, p.x + (dashLeft > 0 ? p.face * 710 : p.vx) * dt),
  );
  if (dashLeft > 0) p.vy = 0;
  else p.vy += 1540 * dt;
  p.y += p.vy * dt;
  p.floor = false;
  p.ground = null;
  // Aterrizaje desde arriba en plataformas de un solo sentido.
  for (const a of platforms)
    if (p.x > a.x - 9 && p.x < a.x + a.w + 9 && old <= a.y && p.y >= a.y) {
      p.y = a.y;
      p.vy = 0;
      p.floor = true;
      p.ground = a;
    }
  if (p.y > 558) {
    hurt();
    return;
  }
  for (const a of stars)
    if (!a.taken && Math.hypot(a.x - p.x, a.y - p.y + 24) < 37) {
      a.taken = true;
      charge(1);
      if (count() % 3 === 0) health = Math.min(3, health + 1);
      burst(a.x, a.y, "#ffeaa2");
      note(85);
      note(92, 0.21, 0.08, "sine", 0.08);
    }
  for (const f of foes)
    if (!f.dead && Math.abs(f.x - p.x) < 27 && Math.abs(f.y - p.y + 19) < 33) {
      if (dashLeft > 0 || (p.vy > 0 && old <= f.y + 3)) {
        strikeFoe(f, true);
        p.vy = dashLeft > 0 ? 0 : -390;
        note(52);
      } else if (inv <= 0 && !book.assist) {
        hurt();
        return;
      }
    }
  for (const g of gates)
    if (!g.on && p.x >= g.x - 26) {
      p.x = Math.min(p.x, g.x);
      if (p.floor && p.y === g.y) {
        terminal(g);
        return;
      }
    }
  if (p.x > 3320 && p.floor && gates.every((g) => g.on)) {
    finish();
    return;
  }
  cam += (Math.max(0, Math.min(3480 - W, p.x - W * 0.35)) - cam) * dt * 6;
}
function rect(x, y, w, h, color, r = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fill();
}
function oval(x, y, w, h, color) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
  c.fill();
}
function poly(color, ...pts) {
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
  c.closePath();
  c.fill();
}
function label(s, x, y, size, color = "#fff", align = "center", weight = 750) {
  c.font = weight + " " + size + "px system-ui";
  c.fillStyle = color;
  c.textAlign = align;
  c.fillText(s, x, y);
}
function light(x, y, r, col) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col);
  g.addColorStop(1, col.slice(0, 7) + "00");
  oval(x, y, r, r, g);
}
function rand(i) {
  let a = Math.sin(i * 893.7) * 3234;
  return a - Math.floor(a);
}
function pine(x, y, h, col) {
  rect(x - h * 0.017, y - h * 0.8, h * 0.034, h * 0.84, col);
  for (let j = 0; j < 6; j++) {
    const u = y - h + j * h * 0.116,
      w = h * (0.063 + j * 0.017);
    poly(
      col,
      x,
      u,
      x - w * 0.62,
      u + h * 0.15,
      x - w,
      u + h * 0.225,
      x - w * 0.38,
      u + h * 0.202,
      x - w * 0.5,
      u + h * 0.24,
      x,
      u + h * 0.21,
      x + w * 0.89,
      u + h * 0.235,
      x + w * 0.7,
      u + h * 0.18,
      x + w,
      u + h * 0.21,
    );
  }
}
// Proyectiles de Brizna. Comparten la misma simulación en la aventura y el duelo.
function powers(dt) {
  dashLeft -= dt;
  cooldown -= dt;
  fireWait -= dt;
  if (keys.x && fireWait <= 0) {
    shots.push({
      x: p.x,
      y: p.y - 27,
      vx: p.face * 610,
      life: boss ? 1.7 : 0.95,
    });
    fireWait = 0.32;
    note(83, 0.12, 0.045, "sine");
  }
  for (const s of shots) {
    s.x += s.vx * dt;
    s.life -= dt;
    if (boss) continue;
    for (const f of foes)
      if (!f.dead && f.hit <= 0 && Math.hypot(s.x - f.x, s.y - f.y) < (f.type === 1 ? 31 : 27)) {
        strikeFoe(f);
        s.life = 0;
        break;
      }
  }
  shots = shots.filter((s) => s.life > 0);
}
function drawShots() {
  for (const s of shots) {
    light(s.x, s.y, 27, "#70ffffee");
    oval(s.x, s.y, 11, 5, "#cfffff");
  }
}
function pulseEffect() {
  if (pulseLeft <= 0) return;
  const progress = 1 - pulseLeft / 0.48;
  c.save();
  c.globalAlpha = Math.max(0, pulseLeft / 0.48);
  c.strokeStyle = "#fff3b0";
  c.lineWidth = 7 - progress * 5;
  c.beginPath();
  c.ellipse(p.x, p.y - 26, 35 + progress * 210, 35 + progress * 210, 0, 0, Math.PI * 2);
  c.stroke();
  light(p.x, p.y - 26, 120 * (1 - progress), "#fff3a899");
  c.restore();
}
function companion() {
  let x = p.x - 35 * p.face,
    y = p.y - 58 + Math.sin(t * 5) * 5;
  light(x, y, 25, "#ffc25288");
  for (let j of [-1, 1])
    oval(x + j * 5, y - 6, 2.7, 5 + Math.sin(t * 32) * 3, "#ffefb8");
  oval(x, y, 5, 5, "#ffffcd");
  if (dashLeft > 0) light(p.x, p.y - 22, 53, "#79efff99");
  if (cooldown > 0)
    rect(p.x - 15, p.y - 72, 30 * (1 - cooldown / 0.85), 3, "#74f8eb");
}
function enterBoss(hp = 12) {
  mode = "duel";
  cam = 0;
  checkpoint = { x: 90, y: 421 };
  respawn();
  health = 3;
  inv = 1;
  particles = [];
  shots = [];
  pulseWait = 0;
  boss = { hp, until: 1.75, orbs: [], x: W - 90, y: 360, attack: 0, warning: null, flash: 0 };
  book.resume = { arena: true, n: 2, items: [], hp, energy: lumen };
  persist();
  const phase = Math.min(2, 2 - Math.floor((hp - 1) / 4));
  const confrontations = [
    ["Nox, señor del eclipse", "«Cuando amanezca, ¿quién recordará las estrellas?» Nox alza el primer sello. Alba sigue cantando dentro del faro.", "Salta las ondas rojas. Cada cuatro impactos rompe un sello."],
    ["El sello de la memoria", "«Alba también intentó devolverme la luz», murmura Nox. La noche se agrieta y marcas rojas anuncian dónde caerán sus cometas.", "Apártate de los anillos del suelo y aprovecha el segundo sello."],
    ["La última noche", "«Si rompes este sello no quedará nada de mí», teme Nox. Del otro lado, Alba responde: «Quedará el guardián que elegiste ser».", "Combina salto, impulso y los tres tipos de ataque para liberar el último sello."],
  ][phase];
  panel(
    confrontations[0],
    '<p>' + confrontations[1] + '</p><div class="mission"><small>' + tr("FASE ") + (phase + 1) + ' / 3</small><p>' + confrontations[2] + '</p></div><p>X / ✧ ' + tr("DISPARAR") + ' · ' + tr("ESPACIO") + ' ↑ ' + tr("SALTAR") + (has(4) ? ' · C / ✦ ' + tr("PULSO") : '') + '</p>',
    [["Enfrentarse a Nox", () => box.close()]],
    "✦   EL FARO",
  );
}
function retryBoss() {
  const hp = boss ? Math.max(4, Math.ceil(boss.hp / 4) * 4) : book.resume?.hp || 12;
  enterBoss(hp);
}
function bossMemory(id) {
  const memory = (en() ? englishMemories : memories)[id];
  mode = "memory";
  panel(
    memory[0],
    '<div class="memory"><span class="speaker">' + memory[1] + '</span><p>' + memory[2] + '</p></div>',
    [["Continuar", () => {
      if (boss.hp === 0) ending(0);
      else box.close();
    }]],
    "✦   RECUERDO " + (id + 1) + " / 9",
  );
}
function damageBoss(amount = 1) {
  if (!boss || boss.hp <= 0 || mode === "code") return;
  boss.hp = Math.max(0, boss.hp - amount);
  boss.flash = 0.18;
  charge(amount * 0.25);
  burst(boss.x - 35, boss.y, "#ffcf9d");
  note(57);
  if (boss.hp % 4 !== 0) return;
  const id = 8 - boss.hp / 4;
  shots = [];
  boss.orbs = [];
  boss.warning = null;
  boss.until = 1.5;
  practice(id, () => {
    learn(id);
    health = 3;
    book.resume = { arena: true, n: 2, items: [], hp: boss.hp, energy: lumen };
    persist();
    bossMemory(id);
  });
}
function battleStep(dt) {
  if (!boss || boss.hp <= 0) return;
  powers(dt);
  boss.flash = Math.max(0, boss.flash - dt);
  const phase = Math.min(2, 2 - Math.floor((boss.hp - 1) / 4));
  let dir =
    Number(!!(keys.d || keys.arrowright)) -
    Number(!!(keys.a || keys.arrowleft));
  p.vx = dir * 270;
  if (dir) p.face = dir;
  p.x = Math.min(
    W - 178,
    Math.max(28, p.x + (dashLeft > 0 ? p.face * 700 : p.vx) * dt),
  );
  if (jumpTime > 0 && (p.floor || airJump)) {
    if (!p.floor) airJump = false;
    p.vy = -587;
    jumpTime = 0;
    note(71);
  }
  jumpTime -= dt;
  p.vy += dt * 1540;
  p.y += p.vy * dt;
  p.floor = p.y >= 421;
  if (p.floor) {
    p.y = 421;
    p.vy = 0;
    airJump = true;
  }
  boss.x = W - 90;
  boss.y = 352 + Math.sin(t * 2) * 22;
  boss.until -= dt;
  if (boss.until <= 0.58 && !boss.warning) {
    const patterns = [["wave"], ["wave", "drop"], ["wave", "drop", "high"]][phase];
    const kind = patterns[Math.floor(seeded(boss.attack++, 151) * patterns.length)];
    boss.warning = { kind, x: Math.max(48, Math.min(W - 195, p.x)) };
  }
  if (boss.until <= 0) {
    const warning = boss.warning || { kind: "wave", x: p.x };
    const speed = 390 - boss.hp * 7;
    if (warning.kind === "drop") {
      boss.orbs.push({ kind: "drop", x: warning.x, y: boss.y - 62, vy: 45 });
      if (phase === 2 && boss.attack % 2 === 0)
        boss.orbs.push({ kind: "drop", x: Math.min(W - 180, warning.x + 105), y: boss.y - 95, vy: 35 });
    } else {
      boss.orbs.push({ kind: warning.kind, x: boss.x - 50, y: warning.kind === "high" ? 328 : 399, vx: -speed * (warning.kind === "high" ? 1.14 : 1) });
    }
    boss.warning = null;
    boss.until = [1.48, 1.18, 0.98][phase] + seeded(boss.attack, 163) * 0.24;
    note(37, 0.5, 0.09);
  }
  for (const orb of boss.orbs) {
    if (orb.kind === "drop") {
      orb.vy += 920 * dt;
      orb.y += orb.vy * dt;
    } else orb.x += orb.vx * dt;
    if (
      !book.assist &&
      inv <= 0 &&
      dashLeft <= 0 &&
      Math.hypot(orb.x - p.x, orb.y - p.y + 20) < 36
    ) {
      orb.dead = true;
      inv = 1.2;
      health--;
      shake = book.reduced ? 0 : 0.2;
      note(40, 0.33, 0.13, "sawtooth");
      if (!health) {
        mode = "lost";
        panel(
          "El eclipse avanza",
          "<p>Las ondas bajas se saltan, las altas se esquivan sin saltar y los anillos avisan dónde caerá un cometa. Volverás al principio del sello actual.</p>",
          [
            ["Reintentar", retryBoss],
            [
              "Activar exploración",
              () => {
                book.assist = true;
                persist();
                retryBoss();
              },
            ],
            ["Portada", home],
          ],
        );
        return;
      }
    }
  }
  boss.orbs = boss.orbs.filter((o) => !o.dead && o.x > -40 && o.y < 490);
  for (const s of shots) {
    if (Math.hypot(s.x - boss.x, s.y - boss.y) < 76) {
      s.life = 0;
      damageBoss(1);
      if (box.open) return;
    }
  }
}
function battleRender() {
  sky(colors[2]);
  rect(0, 0, W, 540, "#140c3766");
  island({ x: -10, y: 421, w: W + 20 }, colors[2]);
  const { x, y, hp, until: charge, warning } = boss;
  light(x, y, 128, charge < 0.58 ? "#ff3e60da" : "#da79ff99");
  for (let i = 0; i < 3; i++) {
    const active = hp > (2 - i) * 4;
    const sx = x - 95 + i * 95;
    c.globalAlpha = active ? 0.9 : 0.18;
    c.save();
    c.translate(sx, y - 115 - Math.sin(t * 2 + i) * 8);
    c.rotate(Math.PI / 4);
    rect(-12, -12, 24, 24, active ? "#ff759c" : "#89e8de", 3);
    rect(-7, -7, 14, 14, "#271438", 2);
    c.restore();
  }
  c.globalAlpha = boss.flash > 0 && Math.sin(t * 70) > 0 ? 0.45 : 1;
  for (let i of [-1, 1]) {
    poly(
      "#190e35",
      x,
      y + 45,
      x + i * 93,
      y - 85,
      x + i * 76,
      y + 20,
      x + i * 64,
      y + 39,
      x + i * 57,
      y + 20,
      x + i * 48,
      y + 56,
    );
    poly("#40205a", x, y, x + i * 52, y - 100, x + i * 47, y - 10);
  }
  oval(x, y, 53, 60, "#140f35");
  oval(x, y, 36, 19, "#ff577d");
  oval(x, y, 9, 19, "#331027");
  oval(x - 6, y - 6, 5, 5, "white");
  c.globalAlpha = 1;
  if (warning) {
    const pulse = 0.42 + Math.sin(t * 18) * 0.2;
    c.globalAlpha = pulse;
    if (warning.kind === "drop") {
      c.strokeStyle = "#ff9c8d";
      c.lineWidth = 3;
      c.beginPath();
      c.ellipse(warning.x, 416, 33 + (0.58 - charge) * 16, 9, 0, 0, Math.PI * 2);
      c.stroke();
      rect(warning.x - 1, 270, 2, 132, "#ff697a");
      if (boss.orbs.length === 0 && boss.attack % 2 === 0 && 2 - Math.floor((hp - 1) / 4) === 2)
        oval(Math.min(W - 180, warning.x + 105), 416, 25, 7, "#ff879a");
    } else if (warning.kind === "high") {
      rect(0, 324, x - 48, 3, "#ff728c");
      label("—  —  —", W / 2, 307, 17, "#ffc0c6");
    } else {
      oval(x - 45, 400, 22 + (0.58 - charge) * 18, 8, "#ff788e");
    }
    c.globalAlpha = 1;
  }
  for (const o of boss.orbs) {
    light(o.x, o.y, 45, o.kind === "high" ? "#ffb057ee" : "#ff3355ff");
    if (o.kind === "drop") {
      c.save();
      c.translate(o.x, o.y);
      c.rotate(t * 4);
      poly("#ffba91", 0, -17, 13, 0, 0, 17, -13, 0);
      poly("#ff536f", 0, -10, 7, 0, 0, 10, -7, 0);
      c.restore();
    } else {
      oval(o.x, o.y, o.kind === "high" ? 24 : 18, o.kind === "high" ? 9 : 18, o.kind === "high" ? "#ffad58" : "#ff424e");
      oval(o.x, o.y, 11, o.kind === "high" ? 5 : 11, "#ffdf9f");
    }
  }
  hero();
  companion();
  drawShots();
  pulseEffect();
  for (let q of particles) oval(q.x, q.y, q.life * 6, q.life * 6, q.color);
  rect(22, 20, 142, 49, "#081126ed", 14);
  label("♥".repeat(health) + "♡".repeat(3 - health), 93, 52, 24, "#ff7c96");
  const compact = W < 600;
  const hudW = compact ? W - 40 : 340;
  const hudX = compact ? 20 : W / 2 - hudW / 2;
  const hudY = compact ? 126 : 18;
  rect(hudX, hudY, hudW, 76, "#081126ed", 16);
  label("N O X", W / 2, hudY + 24, 16, "#ffe0a6");
  label(objective(), W / 2, hudY + 50, compact ? 16 : 14, "#d6e5f1", "center", 550);
  for (let i = 0; i < 3; i++) {
    const remaining = Math.max(0, Math.min(4, hp - (2 - i) * 4));
    const segment = compact ? (hudW - 44) / 3 : 96;
    rect(hudX + (compact ? 16 : 30) + i * segment, hudY + 63, (segment - 8) * remaining / 4, 5, "#fa7293", 2);
  }
  drawLumen(22, 80);
}
function drawAlba(x, y) {
  c.save();
  c.translate(x, y);
  c.scale(-1, 1);
  oval(0, 1, 22, 4, "#180f3355");
  for (const j of [-1, 1]) rect(-6 + j * 6, -15, 10, 16, "#46324c", 4);
  poly("#e5a55b", -14, -28, -19, -4, 14, -4, 18, -28);
  poly("#ffe2a0", -7, -29, -10, -7, 4, -7, 7, -29);
  poly("#58d5c6", 12, -28, 25, -35, 41, -29 + Math.sin(t * 5) * 4, 17, -20, -12, -24, -15, -31);
  poly("#fffbdf", -18, -36, -20, -64, -3, -50, 8, -50, 21, -63, 18, -34);
  poly("#e8a77d", -14, -45, -16, -56, -7, -47);
  poly("#e8a77d", 12, -48, 18, -57, 16, -42);
  oval(0, -38, 21, 18, "#fff9e6");
  rect(-12, -48, 32, 22, "#372544", 11);
  for (const ex of [-3, 11]) {
    light(ex, -37, 10, "#ffdd7288");
    rect(ex, -42, 4, 10, "#ffe58b", 2);
  }
  rect(-16, -25, 32, 7, "#47b8b0", 4);
  oval(8, -21, 4, 4, "#fff1a8");
  c.restore();
}
function endingRender() {
  sky(colors[0]);
  rect(0, 0, W, 540, epilogueStep ? "#ffd77a16" : "#20174655");
  const sunX = W * 0.76;
  light(sunX, 138, epilogueStep ? 230 : 170, "#ffe99499");
  oval(sunX, 138, epilogueStep ? 58 : 48, epilogueStep ? 58 : 48, "#fff2b8");
  const floor = W < 600 ? 188 : 421;
  island({ x: -10, y: floor, w: W + 20 }, colors[0]);
  p = { x: W * 0.22, y: floor, face: 1, floor: true, vx: 0 };
  hero();
  drawAlba(W * 0.34, floor);
  companion();
  const nx = W * 0.53, ny = floor - 44;
  light(nx, ny, 72, "#b5a5ff55");
  poly("#32244f", nx, ny + 43, nx - 52, ny - 30, nx - 39, ny + 37, nx, ny + 18, nx + 39, ny + 37, nx + 52, ny - 30);
  oval(nx, ny, 29, 39, "#241b40");
  oval(nx, ny - 2, 20, 10, "#ffd58c");
  oval(nx, ny - 2, 6, 9, "#476d7b");
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 + t * 0.05;
    gem(nx + Math.cos(a) * 52, ny - 84 + Math.sin(a) * 34, 0.3);
  }
  if (W >= 600) {
    label(tr("LUMA Y ALBA"), W * 0.28, floor + 45, 12, "#fff0c4");
    label("NOX", nx, floor + 17, 12, "#e7d9ff");
  }
}
function ending(step = 0) {
  boss = null;
  epilogueStep = step;
  inv = cooldown = pulseLeft = 0;
  stage = 0;
  mode = "epilogue";
  started = false;
  document.body.classList.add("epilogue");
  $("pause").hidden = true;
  [60, 64, 67, 72, 76, 79, 84].forEach((a, i) =>
    note(a, 0.85, 0.13, "triangle", i * 0.15),
  );
  if (!step) {
    panel(
      "Una última elección",
      '<p>Los sellos caen, pero Luma no dispara. Alba baja la luz hasta dejarla entre los tres. «No he esperado tanto para elegir quién debe desaparecer», dice.</p><div class="memory"><span class="speaker">Nox</span><p>«¿Y si el amanecer me olvida?»<br><strong>Alba:</strong> «Entonces enciende tú el faro cada noche y haz que te encuentre».</p></div>',
      [["Abrir el faro", () => ending(1)]],
      "✦   EL PACTO DEL FARO",
    );
    return;
  }
  book.won = true;
  book.resume = null;
  book.chapter = 0;
  persist();
  panel(
    "La primera mañana",
    "<p>El faro abre sus puertas. Alba abraza a Luma mientras Brizna dibuja la primera constelación del nuevo cielo. Nox deja pasar el sol y, por primera vez, no aparta la mirada.</p><p>Desde entonces, Alba despierta la luz y Nox la acompaña hasta las estrellas. Las islas ya no viven en un ocaso eterno: cada día tiene un final, y cada noche, un guardián que sabe volver.</p><div class=\"ending-stats\"><span>✧ <strong>" +
      book.learned.length +
      " / 9</strong> " + tr("runas") + '</span><span>♦ <strong>' +
      book.best.reduce((a, b) => a + b, 0) +
      " / 28</strong> " + tr("cristales") + '</span><span>✦ <strong>' +
      String(book.seed).padStart(6, "0") + "</strong> " + tr("semilla") + "</span></div>",
    [["Volver a la portada", home], ["Nueva aventura", () => newAdventure(true)]],
    "FIN   /   LUMA",
  );
}
