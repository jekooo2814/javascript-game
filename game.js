function sky(a) {
  if (!valley.naturalWidth) {
    let grad = c.createLinearGradient(0, 0, 0, 490);
    [0, 0.38, 0.68, 1].forEach((v, i) => grad.addColorStop(v, a[i]));
    rect(0, 0, W, 540, grad);
    for (let i = 0; i < 95; i++)
      oval(
        rand(i) * W,
        rand(i + 43) * 202,
        1,
        0.6 + rand(i) * 0.6,
        "#fffada99",
      );
    const sx = W * 0.69 - cam * 0.036;
    light(sx, 183, 215, a[3] + "cc");
    oval(sx, 183, 67, 67, a[3]);
    for (let i = 0; i < 25; i++) {
      let x = ((rand(i) * 1700 + t * 4 - cam * 0.06 + 1800) % 1700) - 230,
        y = 80 + rand(i + 92) * 175;
      oval(x, y, 25 + rand(i) * 120, 2 + rand(i + 1) * 4, "#fff3d735");
    }
    for (let l = 0; l < 3; l++) {
      let shift = cam * (0.11 + l * 0.16),
        col = a[4 + l];
      for (let i = -1; i < 30; i++) {
        let x = i * 137 - shift,
          y = 125 + rand(i + l * 11) * 118 + l * 77;
        poly(
          col,
          x - 192,
          460,
          x - 79,
          y + 80,
          x - 50,
          y + 65,
          x,
          y,
          x + 69,
          y + 76,
          x + 96,
          y + 82,
          x + 215,
          460,
        );
        poly(
          "#ffdaed21",
          x,
          y,
          x + 69,
          y + 76,
          x + 96,
          y + 82,
          x + 188,
          420,
          x + 28,
          y + 90,
          x + 33,
          y + 79,
        );
      }
      for (let i = 0; i < 120; i++) {
        let x = i * 27 - shift;
        if (x < -100 || x > W + 100) continue;
        pine(x, 433 + l * 32, 55 + rand(i + l * 78) * 107 + l * 15, col);
      }
      rect(0, 433 + l * 32, W, 150, col);
    }
  } else {
    c.drawImage(valley, -cam * 0.07, -46, 1170, 658);
    if (stage) {
      rect(0, 0, W, 540, stage === 1 ? "#064ea080" : "#180840a8");
      light(W * 0.66, 118, 180, a[3] + "88");
      oval(W * 0.66, 118, 45, 45, a[3]);
      for (let j = 0; j < 110; j++)
        oval(
          (rand(j) * W + t * 16) % W,
          stage === 1 ? (rand(j + 6) * 540 + t * 40) % 540 : rand(j + 6) * 220,
          1.35,
          1.35,
          "#ffffffaa",
        );
    }
  }
  for (let i = 0; i < 22; i++) {
    let x = i * 159 - cam * 0.68;
    if (x > -100 && x < W + 100)
      pine(x, 540, 146 + rand(i + 7) * 133, a[7] + "99");
  }
  for (let i = 0; i < 6; i++) {
    let x = (W * 0.45 + t * 12 + i * 23) % W,
      y = 162 + Math.sin(i * 43) * 17,
      h = Math.sin(i + t * 4) * 4;
    poly(a[5], x - 7, y + h, x, y, x + 7, y + h, x, y + 3);
  }
}
function island(b, a) {
  const { x, y, w } = b;
  if (x > cam + W + 40 || x + w < cam - 40) return;
  if (b.light) {
    rect(x, y, w, 12, "#57ffeb", 5);
    rect(x, y + 5, w, 28, "#5fffee44", 6);
    return;
  }
  for (let i = 0; i < w - 14; i += 19) {
    let u = x + i + 9,
      h = rand(x + i) * 26;
    if (rand(i + x + 9) > 0.75) oval(u, y - 3, 13, h * 0.7, a[6]);
    for (let j = 0; j < 4; j++)
      poly(
        a[8],
        u + j * 4,
        y,
        u + j * 4 - 5,
        y - h * rand(j + i),
        u + j * 4 + 4,
        y,
      );
    if (rand(i + 33) > 0.77) {
      rect(u, y - h, 2, h, a[8]);
      oval(u + 1, y - h, 4, 4, "#ffec9c");
    }
  }
  rect(x, y, w, 360, a[7], 12);
  for (let j = 0; j < w - 16; j += 29) {
    let u = x + j,
      h = 30 + rand(j + x) * 118;
    poly(
      a[6],
      u,
      y + 6,
      u + 26,
      y + 6,
      u + 24,
      y + h * 0.63,
      u + 12,
      y + h,
      u + 3,
      y + h * 0.85,
    );
    poly(
      "#0c09284d",
      u + 14,
      y + 12,
      u + 26,
      y + 9,
      u + 24,
      y + h * 0.63,
      u + 12,
      y + h,
    );
    if (rand(j + 43) > 0.45)
      for (let k = 0; k < 6; k++)
        oval(u + 9 + Math.sin(k) * 5, y + 13 + k * 9, 4, 6, a[9] + "99");
  }
  rect(x, y, w, 14, a[9], 6);
  rect(x, y - 2, w, 6, a[8], 4);
  for (let j = 6; j < w - 8; j += 13)
    poly(
      a[9],
      x + j - 7,
      y + 9,
      x + j,
      y + 12 + rand(x + j) * 21,
      x + j + 8,
      y + 7,
    );
  if (b.axis) {
    rect(x + 10, y + 25, w - 20, 4, "#77e8e088", 2);
    const mx = x + w / 2;
    light(mx, y + 36, 25, "#71fff077");
    if (b.axis === "x") {
      poly("#b9fff0", mx - 12, y + 36, mx - 3, y + 29, mx - 3, y + 43);
      poly("#b9fff0", mx + 12, y + 36, mx + 3, y + 29, mx + 3, y + 43);
    } else {
      poly("#b9fff0", mx, y + 25, mx - 7, y + 33, mx + 7, y + 33);
      poly("#b9fff0", mx, y + 47, mx - 7, y + 39, mx + 7, y + 39);
    }
  }
}
function gem(x, y, s = 1) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  light(0, 0, 30, "#ffbe4199");
  poly("#fff7b2", 0, -15, 11, -2, 0, 15, -11, -2);
  poly("#ff9b37", 0, 15, 0, -2, 11, -2);
  poly("#ffce4d", 0, 15, 0, -2, -11, -2);
  poly("#ffdf58", 0, -15, 11, -2, 0, -2);
  c.restore();
}
function hero() {
  c.save();
  c.translate(p.x, p.y);
  c.scale(p.face, 1);
  if (inv > 0 && Math.sin(t * 34) < 0) c.globalAlpha = 0.4;
  const run = Math.abs(p.vx) > 30,
    walk = p.floor ? (run ? Math.sin(t * 22) * 6 : 0) : 5;
  if (p.floor) oval(0, 0, 21, 4, "#180f3366");
  for (let j of [-1, 1])
    rect(
      -5 + j * (6 + walk),
      -14,
      10,
      14 - (walk * j > 0 ? 3 : 0),
      "#221837",
      4,
    );
  c.translate(0, p.floor ? Math.abs(walk) * -0.48 + Math.sin(t * 4) : 0);
  poly(
    "#fc4b40",
    -8,
    -24,
    -26,
    -28,
    -46,
    -22 + Math.sin(t * 8) * 5,
    -38,
    -16,
    -46,
    -10 + Math.sin(t * 8) * 4,
    -23,
    -17,
    -9,
    -14,
  );
  poly("#27365d", -11, -24, -23, -5, 2, -7, 14, -4, 9, -25);
  poly("#51618f", -5, -24, -12, -7, 5, -11, 11, -7, 7, -24);
  rect(-16 - walk, -23, 10, 14, "#252043", 5);
  poly("#fffbdf", -18, -36, -20, -62, -3, -48, 8, -49, 21, -61, 18, -34);
  poly("#f6987d", -15, -44, -16, -55, -7, -46);
  poly("#f6987d", 12, -47, 18, -55, 16, -42);
  oval(0, -37, 21, 18, "#fffbef");
  rect(-12, -47, 32, 21, "#1b1933", 11);
  for (let x of [-3, 11]) {
    light(x, -37, 10, "#43ffe684");
    rect(x, -41, 4, 9, "#7efffa", 2);
  }
  rect(-16, -25, 32, 8, "#e63031", 5);
  oval(8, -21, 4, 4, "#ffe79d");
  rect(-12, -25, 23, 3, "#ff9b43", 2);
  c.restore();
}
function drawFoe(f) {
  const x = f.x, y = f.y;
  c.save();
  if (f.hit > 0 && Math.sin(t * 65) > 0) c.globalAlpha = 0.45;
  if (f.type === 1) {
    const flap = Math.sin(t * 17 + f.phase) * 8;
    light(x, y, 34, "#ffbb6480");
    for (const side of [-1, 1]) {
      poly("#8c477a", x, y - 4, x + side * 29, y - 23 - flap, x + side * 24, y + 8, x + side * 6, y + 12);
      poly("#ffb270", x + side * 8, y - 4, x + side * 24, y - 17 - flap, x + side * 18, y + 2);
    }
    oval(x, y, 12, 15, "#34213f");
    oval(x, y - 3, 8, 6, "#ffdf86");
    rect(x - 2, y - 8, 4, 10, "#fff7c7", 2);
    c.restore();
    return;
  }
  poly("#301630", x - 17, y, x - 21, y - 20, x, y - 10, x + 21, y - 20, x + 17, y);
  rect(x - 20, y - 14, 40, 30, "#29132e", 12);
  rect(x - 17, y - 13, 34, 10, "#e94062", 6);
  poly("#fff3b9", x - 14, y - 10, x - 3, y - 6, x - 5, y - 2, x - 13, y - 4);
  poly("#fff3b9", x + 14, y - 10, x + 3, y - 6, x + 5, y - 2, x + 13, y - 4);
  for (const j of [-1, 1]) rect(x + j * 11 - 4, y + 12, 9, 6, "#ff5375", 3);
  if (f.type === 2) {
    poly("#716088", x - 23, y - 15, x - 17, y - 29, x, y - 36, x + 17, y - 29, x + 23, y - 15, x + 15, y - 18, x, y - 25, x - 15, y - 18);
    rect(x - 13, y - 31, 26, 5, "#a391b5", 2);
    if (f.hp === 1) poly("#f1c9ff", x - 2, y - 34, x - 6, y - 27, x + 1, y - 24, x - 2, y - 18, x + 6, y - 26, x + 1, y - 29);
  }
  c.restore();
}
function drawLumen(x, y) {
  if (!has(4)) return;
  rect(x, y, 184, 32, "#0a1730dc", 11);
  label(tr("BRIZNA"), x + 10, y + 21, 10, "#ffe09b", "left", 750);
  for (let i = 0; i < 3; i++) {
    const fill = Math.max(0, Math.min(1, lumen - i));
    rect(x + 70 + i * 34, y + 11, 28, 10, "#35405a", 4);
    if (fill > 0) rect(x + 70 + i * 34, y + 11, 28 * fill, 10, lumen >= 3 ? "#ffe696" : "#76e8da", 4);
  }
}
function render() {
  if (homeScreen) return;
  if (epilogueStep >= 0) {
    endingRender();
    return;
  }
  if (boss) {
    battleRender();
    return;
  }
  let a = colors[stage];
  c.save();
  if (shake > 0 && !book.reduced) c.translate(Math.sin(t * 135) * 4, 0);
  sky(a);
  c.translate(-cam, 0);
  for (const b of platforms) island(b, a);
  for (const g of gates) {
    let col = g.on ? "#7fffca" : "#62f9ff";
    if (!g.on && g.id === 2) {
      rect(g.x + 65, g.y - 205, 6, 205, "#ff4169");
      rect(g.x + 67, g.y - 205, 2, 205, "white");
    }
    light(g.x, g.y - 48, 62, col + "77");
    rect(g.x - 6, g.y - 44, 12, 44, a[7]);
    rect(g.x - 25, g.y - 68, 50, 42, col, 9);
    rect(g.x - 22, g.y - 65, 44, 36, "#152339", 7);
    label(g.on ? "✓" : "JS", g.x, g.y - 40, 20, col);
    if (!g.on) label("▼", g.x, g.y - 80 + Math.sin(t * 4) * 4, 16, col);
  }
  for (let b of stars) if (!b.taken) gem(b.x, b.y + Math.sin(t * 3 + b.x) * 5);
  for (const f of foes) if (!f.dead) drawFoe(f);
  let endY = platforms.find((b) => b.x + b.w === 3480).y;
  const open = gates.every((g) => g.on);
  light(3350, endY - 65, 132, open ? "#84ffeada" : "#8a75b855");
  for (let j = 0; j < 4; j++) {
    c.beginPath();
    c.ellipse(3350, endY - 65, 42 + j * 4, 63 + j * 3, 0, 0, Math.PI * 2);
    c.strokeStyle = open ? (j % 2 ? "#cefff3" : "#4beae6") : "#75658d";
    c.lineWidth = 3;
    c.stroke();
  }
  label(open ? "✓" : "JS", 3350, endY - 59, 22, open ? "#e5fff7" : "#b5a4ca");
  label(tr(open ? "PORTAL ABIERTO" : "PORTAL SELLADO"), 3350, endY - 147, 11, open ? "#caffef" : "#c0b1d2");
  hero();
  companion();
  drawShots();
  pulseEffect();
  for (let q of particles) oval(q.x, q.y, q.life * 6, q.life * 6, q.color);
  c.restore();
  for (let j = 0; j < 44; j++) {
    let x =
        (rand(j) * W * 2 + Math.sin(j + t) * 19 - cam * 0.5 + 2000) % (W + 25),
      y = 230 + rand(j + 50) * 300 + Math.sin(j + t) * 12;
    light(x, y, 7, "#ffcf6d66");
    oval(x, y, 1.7, 1.7, "#ffedab");
  }
  rect(20, 18, 192, 50, "#0b1329e8", 15);
  for (let i = 0; i < 3; i++) {
    let x = 47 + i * 29,
      col = i < health ? "#ff7189" : "#625873";
    oval(x - 5, 39, 6.6, 6.6, col);
    oval(x + 5, 39, 6.6, 6.6, col);
    poly(col, x - 11, 42, x, 53, x + 11, 42);
  }
  gem(143, 42, 0.74);
  label(count() + "/" + stars.length, 177, 48, 17);
  drawLumen(20, 77);
  const compact = W < 600;
  const ow = compact ? W - 40 : 420;
  const ox = compact ? 20 : W / 2 - ow / 2;
  const oy = compact ? 120 : 18;
  rect(ox, oy, ow, 60, "#0b1329e8", 15);
  label("0" + (stage + 1) + "  /  " + tr(worlds[stage]).toUpperCase(), W / 2, oy + 21, compact ? 12 : 10, "#9dd8d2", "center", 700);
  label(objective(), W / 2, oy + 45, compact ? 16 : 15, "#fff0cf", "center", 650);
  const target = gates.find((g) => !g.on);
  if ((target ? target.x : 3350) - cam > W * 0.8)
    label("→", ox + ow - 21, oy + 44, 18, "#ffe299");
  if (t < until) {
    const ny = compact ? 193 : 95;
    const nw = Math.min(W - 40, 440);
    rect(W / 2 - nw / 2, ny, nw, 42, "#11132feb", 14);
    label(notice, W / 2, ny + 27, 14, "#8df5e4");
  }
}
function press(k) {
  if (box.open || homeScreen) return;
  wake();
  started = true;
  keys[k] = true;
  if (k === "c") pulseBlast();
  if (k === "shift" && !has(2)) say("Impulso · disponible en el capítulo 2");
  if (k === "shift" && has(2) && cooldown <= 0) {
    dashLeft = 0.16;
    cooldown = 0.85;
    note(54);
    burst(p.x, p.y - 17, "#86fff0");
  }
  if ([" ", "arrowup", "w"].includes(k)) jumpTime = 0.14;
}
onkeydown = (e) => {
  let k = e.key.toLowerCase();
  if (box.open || homeScreen) return;
  if (k === "j") {
    journal();
    return;
  }
  if (k === "escape" || k === "p") {
    e.preventDefault();
    pause();
    return;
  }
  if (
    [
      "x",
      "c",
      "shift",
      "a",
      "d",
      "arrowright",
      "arrowleft",
      "arrowup",
      "w",
      " ",
    ].includes(k)
  ) {
    e.preventDefault();
    if (!e.repeat) press(k);
  }
};
onkeyup = (e) => (keys[e.key.toLowerCase()] = false);
for (const [id, k] of [
  ["left", "a"],
  ["right", "d"],
  ["jump", "w"],
  ["fire", "x"],
  ["pulse", "c"],
  ["dash", "shift"],
]) {
  const b = $(id);
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    press(k);
  };
  b.onlostpointercapture =
    b.onpointercancel =
    b.onpointerup =
      () => (keys[k] = false);
}
$("pause").onclick = pause;
$("sound").onclick = () => {
  wake();
  mute = !mute;
  updatePrefs();
  $("sound").textContent = mute ? "×" : "♫";
  note(75);
};
$("full").onclick = () =>
  document.fullscreenElement
    ? document.exitFullscreen()
    : document.documentElement.requestFullscreen?.();
box.oncancel = (e) => {
  if (mode === "list") {
    e.preventDefault();
    homeScreen ? home() : pause();
  } else if (mode !== "pause") e.preventDefault();
};
onblur = () => {
  keys = {};
  if (started && !homeScreen && !box.open) pause();
};
load(0);
home();
let previous = performance.now(),
  acc = 0;
function frame(now) {
  acc += Math.min(0.06, (now - previous) / 1000);
  previous = now;
  while (acc >= 1 / 120) {
    if (!homeScreen) step(1 / 120);
    acc -= 1 / 120;
  }
  render();
  requestAnimationFrame(frame);
}
step(0);
requestAnimationFrame(frame);
