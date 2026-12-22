// Recorre la campaña con las físicas del juego. Adelanta el reloj a 120 Hz.
() => {
  const events = [];
  function click(i = 0) {
    box.querySelectorAll(".buttons button")[i].click();
  }
  function answer(id) {
    if (!$("answer")) click(tasks[id][4]);
    $("answer").value = "incorrecto";
    click();
    if (!$("feedback").textContent) throw Error("Falta el mensaje de error");
    $("answer").value = labs[id][3];
    click();
    click();
    events.push("JS " + id);
  }
  $("start").click();
  click();
  for (let j = 0; j < 32000; j++) {
    if (box.open) {
      if (mode === "code") {
        answer(boss ? 8 - boss.hp / 4 : gates.find((g) => !g.on).id);
      } else if (mode === "end") {
        if (book.won)
          return [events, book.learned, box.querySelector("h2").textContent];
        events.push("portal " + stage);
        click();
        click();
      } else if (mode === "duel") {
        events.push("Nox");
        click();
      } else throw Error("Se detuvo en " + mode + " " + stage + " " + p.x);
      continue;
    }
    keys.x = true;
    if (boss) {
      if (boss.orbs.some((o) => o.x > p.x && o.x - p.x < 104) && p.floor)
        jumpTime = 0.12;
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
