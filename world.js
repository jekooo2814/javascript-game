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
function load(i) {
  box.close();
  stage = i;
  shots = [];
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
  stars = platforms
    .slice(1)
    .map((a) => ({ x: a.x + a.w * 0.48, y: a.y - 54, taken: false }));
  foes = [
    [2, 4, 7],
    [2, 4, 8],
    [2, 6, 10],
  ][i].map((k, j) => ({ a: platforms[k], phase: j * 2, dead: false }));
  checkpoint = { x: 100, y: platforms[0].y };
  respawn();
}
function respawn() {
  shots = [];
  dashLeft = 0;
  airJump = true;
  p = { ...checkpoint, vx: 0, vy: 0, face: 1, floor: true };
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
function burst(x, y, color) {
  for (let i = 0; i < 18; i++)
    particles.push({
      x,
      y,
      color,
      vx: Math.random() * 240 - 120,
      vy: -Math.random() * 200,
      life: 0.55,
    });
}
function step(dt) {
  if (box.open) return;
  t += dt;
  inv -= dt;
  shake -= dt;
  for (const a of particles) {
    a.life -= dt;
    a.x += dt * a.vx;
    a.y += dt * a.vy;
    a.vy += dt * 460;
  }
  particles = particles.filter((a) => a.life > 0);
  for (const f of foes) {
    f.x = f.a.x + f.a.w * (0.5 + 0.32 * Math.sin(f.phase + t * 1.65));
    f.y = f.a.y - 18;
  }
  if (!started) return;
  if (boss) {
    battleStep(dt);
    return;
  }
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
  // Aterrizaje desde arriba en plataformas de un solo sentido.
  for (const a of platforms)
    if (p.x > a.x - 9 && p.x < a.x + a.w + 9 && old <= a.y && p.y >= a.y) {
      p.y = a.y;
      p.vy = 0;
      p.floor = true;
    }
  if (p.y > 558) {
    hurt();
    return;
  }
  for (const a of stars)
    if (!a.taken && Math.hypot(a.x - p.x, a.y - p.y + 24) < 37) {
      a.taken = true;
      if (count() % 3 === 0) health = Math.min(3, health + 1);
      burst(a.x, a.y, "#ffeaa2");
      note(85);
      note(92, 0.21, 0.08, "sine", 0.08);
    }
  for (const f of foes)
    if (!f.dead && Math.abs(f.x - p.x) < 27 && Math.abs(f.y - p.y + 19) < 33) {
      if (dashLeft > 0 || (p.vy > 0 && old <= f.y + 3)) {
        f.dead = true;
        burst(f.x, f.y, "#ff6167");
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
      if (!f.dead && Math.hypot(s.x - f.x, s.y - f.y) < 27) {
        f.dead = true;
        burst(f.x, f.y, "#ff8364");
        note(45);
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
function enterBoss() {
  mode = "duel";
  cam = 0;
  checkpoint = { x: 90, y: 421 };
  respawn();
  health = 3;
  inv = 1;
  particles = [];
  boss = { hp: 12, until: 1.75, orbs: [], x: W - 90, y: 360 };
  panel(
    "Nox, señor del eclipse",
    "<p>«Cuando amanezca, ¿quién recordará las estrellas?» Nox despliega tres sellos alrededor del faro. Dentro, Alba todavía canta.</p><p>Mira a la derecha y mantén X o ✧ para disparar. Salta sobre las ondas rojas o atraviésalas con Mayús. Cada cuatro impactos podrás deshacer un sello.</p>",
    [["Enfrentarse a Nox", () => box.close()]],
    "✦   EL FARO",
  );
}
function battleStep(dt) {
  powers(dt);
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
  if (boss.until <= 0) {
    boss.orbs.push({ x: boss.x - 50, y: 399 });
    boss.until = 1 + boss.hp * 0.05;
    note(37, 0.5, 0.09);
  }
  for (let orb of boss.orbs) {
    orb.x -= dt * (380 - boss.hp * 8);
    if (
      !book.assist &&
      inv <= 0 &&
      dashLeft <= 0 &&
      Math.hypot(orb.x - p.x, orb.y - p.y + 20) < 36
    ) {
      inv = 1.2;
      health--;
      note(40, 0.33, 0.13, "sawtooth");
      if (!health) {
        mode = "lost";
        panel(
          "El eclipse avanza",
          "<p>Espera el destello rojo y salta cuando la onda se acerque.</p>",
          [
            ["Reintentar", enterBoss],
            [
              "Activar exploración",
              () => {
                book.assist = true;
                persist();
                enterBoss();
              },
            ],
            ["Portada", home],
          ],
        );
        return;
      }
    }
  }
  boss.orbs = boss.orbs.filter((o) => o.x > -20);
  for (const s of shots) {
    if (Math.hypot(s.x - boss.x, s.y - boss.y) < 76) {
      s.life = 0;
      boss.hp--;
      burst(s.x, s.y, "#ffba94");
      note(57);
      if (boss.hp % 4 === 0) {
        let id = 8 - boss.hp / 4;
        shots = [];
        boss.orbs = [];
        boss.until = 1.5;
        practice(id, () => {
          learn(id);
          health = 3;
          if (boss.hp === 0) ending();
          else box.close();
        });
        return;
      }
    }
  }
}
function battleRender() {
  sky(colors[2]);
  rect(0, 0, W, 540, "#140c3766");
  island({ x: -10, y: 421, w: W + 20 }, colors[2]);
  const { x, y, hp, until: charge } = boss;
  light(x, y, 128, charge < 0.4 ? "#ff3e60da" : "#da79ff99");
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
  for (const o of boss.orbs) {
    light(o.x, o.y, 45, "#ff3355ff");
    oval(o.x, o.y, 18, 18, "#ff424e");
    oval(o.x, o.y, 11, 11, "#ffce94");
  }
  hero();
  companion();
  drawShots();
  for (let q of particles) oval(q.x, q.y, q.life * 6, q.life * 6, q.color);
  rect(22, 20, 127, 45, "#0b133dee", 20);
  label("♥".repeat(health) + "♡".repeat(3 - health), 85, 51, 25, "#ff6a8a");
  rect(W / 2 - 150, 80, 300, 48, "#0a132cdd", 13);
  label("N O X", W / 2, 104, 17);
  rect(W / 2 - 133, 112, (266 * hp) / 12, 6, "#fa628b", 3);
}
function ending() {
  mode = "end";
  book.won = true;
  book.resume = null;
  book.chapter = 0;
  persist();
  [60, 64, 67, 72, 76, 79, 84].forEach((a, i) =>
    note(a, 0.85, 0.13, "triangle", i * 0.15),
  );
  panel(
    "La primera mañana",
    "<p>Alba sale del faro y abraza a Luma. «El cielo tiene sitio para los dos». Brizna lleva la última estrella al otro lado de las montañas. Nox la sigue y, por primera vez, deja que llegue el día.</p><p>Al atardecer la estrella vuelve. Y Nox, que ya no tiene miedo, enciende cada noche el faro.</p><small>✦ " +
      book.learned.length +
      " / 9 RUNAS   ·   ♦ " +
      book.best.reduce((a, b) => a + b, 0) +
      " / 28 CRISTALES</small><p></p>",
    [["Volver a la portada", home]],
    "FIN   /   LUMA",
  );
}
