// Comprueba las mecánicas nuevas de forma aislada en una página del juego.
() => {
  const checks = [];
  function check(name, condition) {
    if (!condition) throw Error(name);
    checks.push(name);
  }
  function enter(chapter) {
    begin(chapter);
    if (box.open) box.close();
    keys = {};
  }
  function signature() {
    return JSON.stringify({
      stars: stars.map((s) => [s.offset, s.height]),
      foes: foes.map((f) => [f.type, f.phase, f.speed]),
    });
  }

  enter(0);
  const originalSeed = book.seed;
  const original = signature();
  enter(0);
  check("Misma semilla, mismo nivel", signature() === original);
  book.seed = originalSeed + 137;
  enter(0);
  check("Otra semilla, otra disposición", signature() !== original);
  book.seed = originalSeed;

  enter(1);
  const moving = platforms.find((platform) => platform.axis === "y");
  check("Plataformas móviles en el capítulo 2", !!moving);
  gates[0].on = true;
  p.x = moving.x + moving.w / 2;
  p.y = moving.y;
  p.vx = p.vy = 0;
  inv = 999;
  p.floor = true;
  p.ground = moving;
  const relativeX = p.x - moving.x;
  const relativeY = p.y - moving.y;
  for (let i = 0; i < 90; i++) step(1 / 120);
  check("La plataforma se mueve", Math.abs(moving.y - moving.baseY) > 1);
  check("La plataforma transporta a Luma", Math.abs(p.x - moving.x - relativeX) < 0.01 && Math.abs(p.y - moving.y - relativeY) < 0.01);

  enter(2);
  check("Tres clases de sombras", new Set(foes.map((f) => f.type)).size === 3);
  const shell = foes.find((f) => f.type === 2);
  strikeFoe(shell);
  check("El primer impacto agrieta el caparazón", shell.hp === 1 && !shell.dead);
  shell.hit = 0;
  strikeFoe(shell);
  check("El segundo impacto derrota al caparazón", shell.dead && lumen === 1);

  const lockedFoe = foes.find((f) => !f.dead);
  lumen = 3;
  pulseWait = 0;
  press("c");
  check("El Pulso requiere su runa", !pulseLeft && lumen === 3);
  learn(4);
  syncControls();
  lockedFoe.x = p.x;
  lockedFoe.y = p.y;
  press("c");
  check("El Pulso ataca y consume tres cargas", pulseLeft > 0 && lockedFoe.dead && lumen === 1);
  check("El control táctil del Pulso se desbloquea", !$("pulse").hidden);

  lumen = 2;
  enterBoss();
  box.close();
  for (let i = 0; i < 4; i++) damageBoss();
  check("Cuatro impactos abren la runa del sello", boss.hp === 8 && mode === "code" && !!$("box").querySelector('input[name="rune-answer"]'));
  box.querySelector('input[name="rune-answer"][value="' + 0 + '"]').click();
  box.querySelectorAll(".buttons button")[0].click();
  box.querySelectorAll(".buttons button")[0].click();
  box.querySelectorAll(".buttons button")[0].click();
  check("El sello completado se guarda", book.resume.hp === 8 && book.learned.includes(6));
  const save = JSON.parse(JSON.stringify(book.resume));
  home();
  begin(2, save);
  check("Continuar restaura el duelo y la carga", boss.hp === 8 && lumen === save.energy && save.energy >= 2 && mode === "duel");
  box.close();
  boss.hp = 7;
  retryBoss();
  check("Reintentar conserva el sello actual", boss.hp === 8);
  box.close();
  boss.until = 0.57;
  battleStep(0.01);
  check("Nox telegrafía sus ataques", !!boss.warning && ["wave", "drop"].includes(boss.warning.kind));

  const previousSeed = book.seed;
  book.lang = "en";
  book.assist = book.reduced = true;
  newAdventure(true);
  check("Nueva aventura reinicia progreso y crea otra semilla", book.seed !== previousSeed && book.learned.length === 0 && book.chapter === 0);
  check("Nueva aventura conserva preferencias", book.lang === "en" && book.assist && book.reduced);
  return checks;
};
