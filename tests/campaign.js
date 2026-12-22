// Recorre la campaña con las físicas del juego. Adelanta el reloj a 120 Hz.
() => {
  const events = [];
  let retries = 0;
  function click(i = 0) {
    box.querySelectorAll(".buttons button")[i].click();
  }
  function answer(id) {
if (document.querySelector("#answer, input:not([type=radio])")) throw Error("Las runas no deben pedir texto");
const correct = id < 6 ? tasks[id][4] : [0, 1, 1][id - 6];
 const wrong = [...box.querySelectorAll('input[name="rune-answer"]')].find(o => Number(o.value) !== correct);
wrong.click(); click();
if (!$("feedback").textContent) throw Error("Falta el mensaje de error");
box.querySelector('input[name="rune-answer"][value="' + correct + '"]').click(); click();
click();
events.push("JS " + id);
}
$("start").click();
  click();
  for (let j = 0; j < 32000; j++) {
    if (box.open) {
      if (mode === "code") {
        answer(boss ? 8 - boss.hp / 4 : gates.find((g) => !g.on).id);
      } else if (mode === "memory") {
        events.push("memory");
        click();
      } else if (mode === "epilogue") {
        if (book.won)
          return [events, book.learned, box.querySelector("h2").textContent];
        click();
      } else if (mode === "end") {
 events.push("portal " + stage);
 click();
 } else if (mode === "choice") {
 box.querySelector('input[name="story-choice"][value="0"]').click();
 box.querySelectorAll(".buttons button")[0].click();
 events.push("choice");
 } else if (mode === "intro") {
 click();
 } else if (mode === "duel") {
        events.push("Nox");
        click();
      } else if (mode === "lost") {
        if (++retries > 24) throw Error("Demasiados reintentos " + events);
        events.push("retry");
        click();
      } else throw Error("Se detuvo en " + mode + " " + stage + " " + p.x);
      continue;
    }
    keys.x = true;
    keys.a = keys.d = false;
    if (boss) {
      const drops = boss.orbs.some((o) => o.kind === "drop" && Math.abs(o.x - p.x) < 85);
      if (boss.warning?.kind === "drop" || drops) {
        keys.a = p.x > 38;
        keys.d = p.x <= 32;
      } else {
        keys.d = p.x < 90;
        keys.a = p.x > 112;
      }
      const wave = boss.orbs.some((o) => o.kind === "wave" && o.x > p.x && o.x - p.x < 112);
      const high = boss.orbs.some((o) => o.kind === "high" && Math.abs(o.x - p.x) < 155);
      if (wave && !high && p.floor) jumpTime = 0.12;
    } else {
      keys.d = true;
      let a = platforms.find(
        (b) => p.x >= b.x - 9 && p.x <= b.x + b.w + 9 && p.y === b.y,
      );
      if (
        p.floor &&
        a &&
        !a.light &&
        a.x + a.w < 3480 &&
        p.x > a.x + a.w - 25 &&
        !platforms.some((b) => b.light && b.x === a.x + a.w)
      )
        jumpTime = 0.12;
      if (
        p.floor &&
        foes.some((f) => !f.dead && f.a === a && f.x > p.x && f.x - p.x < 90)
      )
        jumpTime = 0.12;
    }
    step(1 / 120);
  }
  throw Error("Tiempo agotado " + events + " " + stage + " " + p.x);
};
