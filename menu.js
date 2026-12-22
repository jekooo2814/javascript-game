const valley = new Image();
valley.src = "assets/valley.png";
const story = [
  [
    "El día que se detuvo el sol",
    "Durante generaciones, Alba hizo nacer los días y Nox protegió las noches. Hoy el sol no terminó de salir. «Tu hermana está en el faro, sujetando el amanecer para que no se apague», explica Brizna. «Nox cerró el camino. Yo era su chispa… y huí cuando más me necesitaba».",
    "Repara las dos runas que Alba dejó en el bosque y cruza el portal. Salta sobre las sombras o dispara con X. Cada tres cristales recuperas un corazón y cargas la luz de Brizna.",
  ],
  [
    "Una voz en el hielo",
    "Tras la cascada helada suena la canción de tres notas que Alba te enseñó. Su voz llega a través de una runa: «Nox no quiere destruir el día. Teme que, al amanecer, nadie vuelva a mirar sus estrellas. Repara el faro, Luma; no borres la noche».",
    "Desactiva el láser y reconstruye la ruta. El impulso te permite cruzar sombras y las plataformas móviles alcanzan nuevas alturas.",
  ],
  [
    "El último guardián",
    "«Nox y yo éramos la misma llama», admite Brizna. «Confundió mi miedo con un adiós. Si tú también te asustas y sigues adelante, quizá comprenda que no está solo». Al final del santuario, Alba mantiene tres sellos alrededor del amanecer.",
    "Recupera las dos últimas runas del camino. Recoge luz para el Pulso de Brizna y prepárate para liberar los tres sellos del faro.",
  ],
];
const memories = [
  ["El mensaje del bosque", "Alba", "«Si has conseguido encender esta runa, vas por buen camino. Las escribí para guiar a quien viniera al faro. El código no es una cerradura: es una promesa de que el camino puede repararse»."],
  ["La segunda nota", "Alba", "«Cuando un salto no baste, busca otra forma de continuar. Te enseñé a sumar porque nadie crece de una sola vez. Me queda un poco de luz; seguiré cantando para que puedas encontrarme»."],
  ["La confesión del hielo", "Nox", "«Alba vino a hablar conmigo, no a encarcelarme. Cerré las puertas antes de escucharla. Al detener el sol dejé el amanecer atrapado en sus manos. No sé cómo volver atrás sin perder todo lo que fui»."],
  ["Una ruta para volver", "Alba", "«Cada baldosa repite la misma señal. Así era nuestra canción: una voz comenzaba y la otra respondía. Nox también necesita una respuesta, aunque todavía no sepa pedirla»."],
  ["El regalo de Brizna", "Brizna", "«Los cristales guardan pequeños instantes de valor. Los míos, los de Alba y ahora los tuyos. Con tres cargas puedo rodearte de un pulso de luz: úsalo cuando las sombras te cierren el paso»."],
  ["Antes del faro", "Alba", "«Los sellos no contienen a Nox; contienen su miedo. Libera las tres partes y recuerda que un amanecer completo necesita también una noche que lo espere»."],
  ["La propiedad del cielo", "Nox", "«Todavía usas el lenguaje de Alba. Ella decía que una estrella no era algo que pudiera pertenecerme. Quizá proteger nunca significó guardar bajo llave»."],
  ["Las dos condiciones", "Alba", "«La luz y el valor solo abren la jaula juntos. Lo hicimos, Luma. Ahora deja que Nox vea el faro por dentro: queda una última decisión y debe ser suya»."],
  ["El espacio entre dos luces", "Luma", "«No he venido a elegir entre el sol y las estrellas. He venido a recuperar a mi hermana y a enseñaros que ninguno tiene que desaparecer para que el otro brille»."],
];
const chapterInfo = [
  "Sigue las señales de Alba y aprende a correr, saltar y lanzar destellos.",
  "Domina el doble salto y el impulso entre hielo y plataformas móviles.",
  "Carga el Pulso de Brizna y libera los tres sellos del faro.",
];
let homeScreen = true,
  boss = null,
  shots = [],
  dashLeft = 0,
  cooldown = 0,
  airJump = true,
  fireWait = 0,
  lumen = 0,
  pulseLeft = 0,
  pulseWait = 0,
  epilogueStep = -1;
let book = {
  chapter: 0,
  unlocked: 0,
  best: [0, 0, 0],
  learned: [],
  resume: null,
  assist: false,
  muted: false,
  reduced: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false,
  won: false,
  decisions: [],
  seed: Math.floor(Math.random() * 900000) + 100000,
};
try {
  const saved = JSON.parse(localStorage.lumaJourney || "{}");
  Object.assign(book, saved);
  if (!Array.isArray(book.best)) book.best = [0, 0, 0];
  if (!Array.isArray(book.learned)) book.learned = [];
  if (!Array.isArray(book.decisions)) book.decisions = [];
  if (!Number.isInteger(book.seed)) book.seed = Math.floor(Math.random() * 900000) + 100000;
} catch {}
mute = book.muted;
function persist() {
  try {
    localStorage.lumaJourney = JSON.stringify(book);
  } catch {}
}
function updatePrefs() {
  book.muted = mute;
  document.body.classList.toggle("reduce-motion", !!book.reduced);
  $("sound").textContent = mute ? "×" : "♫";
  $("sound").setAttribute("aria-pressed", String(!mute));
  persist();
}
function syncControls() {
  $("dash").hidden = !has(2);
  $("pulse").hidden = !has(4);
  $("pulse").classList.toggle("ready", lumen >= 3);
}
function objective() {
  if (epilogueStep >= 0) return tr("El amanecer ha vuelto");
  if (boss) {
    const seal = Math.min(3, 4 - Math.ceil(boss.hp / 4));
    return tr("Sello ") + seal + tr(" / 3 · Rompe la defensa de Nox");
  }
  const next = gates.find((g) => !g.on);
  if (!next) return tr("Portal abierto · alcanza la siguiente isla");
  const title = en() ? englishTasks[next.id][0] : tasks[next.id][0];
  return tr("Runa ") + (next.id % 2 + 1) + tr("/2 · ") + title;
}
function charge(amount) {
  lumen = Math.max(0, Math.min(3, lumen + amount));
  syncControls();
}
function has(id) {
  return book.learned.includes(id);
}
function learn(id) {
  if (!has(id)) book.learned.push(id);
  syncControls();
  persist();
}
function resetJourney() {
  const prefs = {
    lang: book.lang,
    assist: book.assist,
    muted: book.muted,
    reduced: book.reduced,
  };
  Object.assign(book, {
    chapter: 0,
    unlocked: 0,
    best: [0, 0, 0],
    learned: [],
    resume: null,
    won: false,
    decisions: [],
    seed: Math.floor(Math.random() * 900000) + 100000,
    ...prefs,
  });
  lumen = 0;
  persist();
  syncControls();
}
function newAdventure(skipConfirm = false) {
  if (!skipConfirm && (book.resume || book.unlocked || book.learned.length)) {
    mode = "confirm";
    panel(
      "Empezar de nuevo",
      "<p>Una nueva aventura crea otra disposición de cristales, sombras y ataques. Se reemplazará el progreso de la partida actual.</p><p>El idioma y los ajustes se conservarán.</p>",
      [
        ["Crear nueva aventura", () => { resetJourney(); begin(0); }],
        ["Conservar partida", home],
      ],
    );
    return;
  }
  resetJourney();
  begin(0);
}
for (let j = 0; j < 42; j++) {
  const e = document.createElement("b");
  e.style.cssText =
    "left:" +
    rand(j + 1) * 100 +
    "%;top:" +
    rand(j + 8) * 115 +
    "%;animation-delay:-" +
    rand(j + 3) * 8 +
    "s";
  $("embers").append(e);
}
function home() {
  applyLanguage();
  box.close();
  homeScreen = true;
  started = false;
  epilogueStep = -1;
  keys = {};
  document.body.classList.remove("playing", "epilogue");
  $("title").hidden = false;
  $("pause").hidden = true;
  $("start").textContent = book.resume
    ? "Continuar"
    : book.won
      ? "Volver a jugar"
      : book.unlocked
        ? "Continuar"
        : "Comenzar aventura";
  $("start").textContent = tr($("start").textContent);
  $("newGame").hidden = !(book.resume || book.unlocked || book.learned.length || book.won);
  $("journey").textContent = book.won
    ? tr("✦ Amanecer restaurado · 9/9 runas")
    : book.resume || book.unlocked
      ? tr("Capítulo ") + (book.chapter + 1) + tr(" / 3 · ") + book.learned.length + tr("/9 runas")
      : tr("3 capítulos · 9 runas · Una aventura completa");
  syncControls();
  updatePrefs();
}
function panel(title, body, buttons, tag = "LUMA   ✦   ISLAS DEL OCASO") {
  title = tr(title);
  tag = tr(tag);
  body = tr(body);
  keys = {};
  jumpTime = 0;
  box.dataset.mode = mode;
  box.setAttribute("aria-labelledby", "panel-title");
  box.innerHTML =
    "<small>" +
    tag +
    "</small><h2 id=\"panel-title\">" +
    title +
    "</h2>" +
    body +
    '<div class="buttons"></div><div id="feedback" aria-live="polite"></div>';
  buttons.forEach(([text, fn], i) => {
    let b = document.createElement("button");
    b.textContent = tr(text);
    b.className = i ? "" : "primary";
    b.onclick = () => {
      wake();
      note(71, 0.11, 0.05);
      fn();
    };
    box.querySelector(".buttons").append(b);
  });
  if (!box.open) box.showModal();
  box.scrollTop = 0;
}
function chapters() {
  mode = "list";
  panel(
    "Capítulos",
    '<div id="chapters"></div>',
    [["Volver", home]],
    "✦   MAPA DE LAS ISLAS",
  );
  worlds.forEach((name, i) => {
    const b = document.createElement("button");
    b.className = "chapter" + (i < book.unlocked || book.won ? " complete" : "");
    b.disabled = i > book.unlocked;
    const runes = book.learned.filter((id) => Math.floor(id / 2) === i).length;
    b.innerHTML = tr(
      "<small>" +
        (i < book.unlocked || book.won ? "✓ COMPLETO" : "CAPÍTULO 0" + (i + 1)) +
        "  /  " +
        (b.disabled ? "BLOQUEADO" : "♦ " + book.best[i] + " CRISTALES · ✧ " + runes + "/2 RUNAS") +
        "</small><strong>" +
        name +
        "</strong><span>" +
        (b.disabled ? "Restaura el portal del capítulo anterior." : chapterInfo[i]) +
        "</span>",
    );
    b.onclick = () => {
      wake();
      begin(i, i === book.chapter ? book.resume : null);
    };
    $("chapters").append(b);
  });
}
function journal() {
  const back = homeScreen ? home : pause;
  mode = "list";
  panel(
    "Diario de Luma",
    '<div class="ability-list"><p><span>✧ <strong>' + tr("Destello") + '</strong></span><span>' + tr("X · Dispara a las sombras") + '</span></p><p><span>' +
      (has(1) ? "✧" : "◇") + " <strong>" + tr("Doble salto") + "</strong></span><span>" + tr(has(1) ? "Salta de nuevo en el aire" : "Se aprende en el capítulo 1") + '</span></p><p><span>' +
      (has(2) ? "✧" : "◇") + " <strong>" + tr("Impulso") + "</strong></span><span>" + tr(has(2) ? "Mayús · Atraviesa peligros" : "Se aprende en el capítulo 2") + '</span></p><p><span>' +
      (has(4) ? "✧" : "◇") + " <strong>" + tr("Pulso de Brizna") + "</strong></span><span>" + tr(has(4) ? "C · Consume tres cargas de luz" : "Se desbloquea en el capítulo 3") + '</span></p></div><div class="journal-meta"><small>RUNAS   ' +
      book.learned.length +
      ' / 9</small><small>' + tr("SEMILLA") + ' ' + book.seed + '</small></div><div id="notes"></div>',
    [["Volver", back]],
    "✦   HABILIDADES, RECUERDOS Y CÓDIGO",
  );
  labs.forEach(([topic, , , example, , explain], i) => {
    if (en()) [topic, , explain] = englishLabs[i];
    const memory = (en() ? englishMemories : memories)[i];
    const d = document.createElement("details");
    d.innerHTML =
      "<summary>" +
      (has(i) ? "✦ " : "◇ ") +
      topic +
      "</summary><pre></pre><p>" +
      explain +
      "</p>" +
      (has(i) ? '<blockquote><strong>' + memory[0] + '</strong><span>' + memory[1] + '</span><p>' + memory[2] + '</p></blockquote>' : '<p class="locked-note">' + tr("Restaura esta runa para recuperar su recuerdo.") + "</p>");
    d.querySelector("pre").textContent = example;
    $("notes").append(d);
  });
}
function settings() {
  mode = "list";
  panel(
    "Ajustes",
    '<div class="setting-note"><strong>' + tr("Juega a tu manera") + '</strong><p>' + tr("Exploración elimina el daño de enemigos y golpes de Nox. Las caídas siempre devuelven al último punto de control.") + '</p></div><p class="save-note">✓ ' + tr("Guardado automático en este navegador") + '</p>',
    [
      [en() ? "Español" : "English", toggleLanguage],
      [
        "Sonido · " + (mute ? "No" : "Sí"),
        () => {
          mute = !mute;
          updatePrefs();
          settings();
        },
      ],
      [
        "Exploración · " + (book.assist ? "Sí" : "No"),
        () => {
          book.assist = !book.assist;
          persist();
          settings();
        },
      ],
      [
        "Movimiento reducido · " + (book.reduced ? "Sí" : "No"),
        () => {
          book.reduced = !book.reduced;
          updatePrefs();
          settings();
        },
      ],
      ["Volver", homeScreen ? home : pause],
    ],
  );
}
function pause() {
  mode = "pause";
  panel(
    "Pausa",
    '<div class="pause-objective"><small>' + tr("OBJETIVO ACTUAL") + '</small><strong>' + objective() + '</strong></div><div class="pause-stats"><span>♦ ' +
      count() +
      " / " +
      stars.length +
      tr(" cristales") + '</span><span>✧ ' +
      gates.filter((g) => g.on).length +
      tr(" / 2 runas") + '</span><span>✦ ' + lumen + tr(" / 3 luz") + '</span></div><p>' + tr("A y D o flechas para correr. Espacio para saltar. Mantén X para disparar. Pulsa J para abrir el diario.") + (has(4) ? " " + tr("Usa C para el Pulso de Brizna.") : "") + '</p>',
    [
      ["Seguir", () => box.close()],
      ["Diario", journal],
      ["Ajustes", settings],
      ["Reiniciar capítulo", () => begin(stage)],
      ["Portada", home],
    ],
    worlds[stage].toUpperCase(),
  );
}
function begin(i, save = null) {
  epilogueStep = -1;
  document.body.classList.add("playing");
  document.body.classList.remove("epilogue");
  load(i);
  lumen = save?.energy || 0;
  homeScreen = false;
  $("title").hidden = true;
  $("pause").hidden = false;
  started = true;
  book.chapter = i;
  syncControls();
  if (save) {
    gates.slice(0, save.n || 0).forEach((g) => enable(g));
    stars.forEach((s, j) => (s.taken = (save.items || []).includes(j)));
    respawn();
    inv = 2;
    if (save.arena) {
      enterBoss(save.hp || 12);
      return;
    }
  } else {
    book.resume = { n: 0, items: [], energy: lumen };
    persist();
  }
  mode = "intro";
  const [title, text, goal] = (en() ? englishStory : story)[i];
  panel(
    title,
    "<p class=\"story-copy\">" +
      text +
      "</p><div class=\"mission\"><small>" + tr("OBJETIVO DEL CAPÍTULO") + "</small><p>" +
      goal +
      '</p></div><div class="key-guide"><span>← → / A D <b>' + tr("MOVER") + '</b></span><span>' + tr("ESPACIO") + ' <b>' + tr("SALTAR") + '</b></span><span>X <b>' + tr("DISPARAR") + '</b></span></div>',
    [
      ["Entrar al mundo", () => box.close()],
      ["Portada", home],
    ],
    "CAPÍTULO 0" + (i + 1) + "   /   " + worlds[i].toUpperCase(),
  );
}
$("start").onclick = () => {
  wake();
  if (book.won && !book.resume) newAdventure(true);
  else begin(book.chapter, book.resume);
};
function enable(g) {
  g.on = true;
  checkpoint = { x: g.x, y: g.y };
  health = 3;
  if (g.id === 0 || g.id === 3)
    for (let j = 0; j < 4; j++)
      platforms.push({ x: g.x + 100 + 91 * j, y: g.y, w: 91, light: true });
}
function activate(g) {
  enable(g);
  book.resume = {
    n: gates.filter((a) => a.on).length,
    items: stars.flatMap((s, i) => (s.taken ? [i] : [])),
    energy: lumen,
  };
  learn(g.id);
  burst(g.x, g.y - 40, "#60fff1");
  say(
    [
      "Puente activo",
      "Doble salto · pulsa salto dos veces",
      "Impulso · Mayús o »",
      "Ruta construida",
      "Salto mejorado · Pulso de Brizna con C",
      "Portal cargado",
    ][g.id],
  );
  [64, 71, 76].forEach((a, i) => note(a, 0.45, 0.12, "triangle", i * 0.1));
  const memory = (en() ? englishMemories : memories)[g.id];
  mode = "memory";
  panel(
    memory[0],
    '<div class="memory"><span class="speaker">' + memory[1] + '</span><p>' + memory[2] + '</p></div>',
    [["Seguir viaje", () => box.close()]],
    "✦   RECUERDO " + (g.id + 1) + " / 9",
  );
}
function finish() {
  mode = "end";
  book.best[stage] = Math.max(book.best[stage], count());
  if (stage === 2) {
    book.resume = { arena: true, n: 2, items: [], hp: 12, energy: lumen };
    persist();
    enterBoss();
    return;
  }
  book.unlocked = Math.max(book.unlocked, stage + 1);
  book.chapter = stage + 1;
  book.resume = { n: 0, items: [], energy: lumen };
  persist();
  panel(
    "Portal restaurado",
    '<div class="chapter-result"><strong>✦ ' +
      count() +
      " / " +
      stars.length +
      '</strong><span>' + tr("cristales encontrados") + '</span><strong>✧ 2 / 2</strong><span>' + tr("runas activadas") + '</span></div><p>' +
      [
        "Alba contesta con la segunda nota de la canción. Brizna despliega sus alas: «Tu doble salto ya está listo. La voz viene de las cumbres; ahora sabemos que Alba puede comunicarse a través de las runas».",
        "La bufanda de Luma arde con una luz serena. «Por eso Nox protegía la nieve con un láser», dice Brizna. «No quería herirnos; intentaba cerrar el camino. Tendrás que usar el impulso para seguir».",
      ][stage] +
      "</p>",
    [
      ["Siguiente capítulo", () => begin(stage + 1, book.resume)],
      ["Portada", home],
    ],
  );
  [60, 64, 67, 72, 76, 79, 84].forEach((a, i) =>
    note(a, 0.6, 0.12, "triangle", i * 0.12),
  );
}
const crossroads = [
  {
    title: ["?A qui?n escuchar? Luma en las cumbres?", "Who will Luma listen to in the peaks?"],
    text: ["Brizna se?ala una melod?a que baja de la nieve. Las huellas de Nox se pierden en la otra direcci?n.", "Brizna points to a melody drifting down from the snow. Nox?s footprints fade in the other direction."],
    options: [["Seguir la canci?n de Alba", "Follow Alba?s song"], ["Seguir las huellas de Nox", "Follow Nox?s footprints"]],
    notes: ["La canci?n te acompa?a con una carga de luz.", "Las sombras te reconocen y te regalan una carga de luz."],
    notesEn: ["The song travels with you as one charge of light.", "The shadows recognise you and offer one charge of light."],
  },
  {
    title: ["?Qu? aprender? Luma de las sombras?", "What will Luma learn from the shadows?"],
    text: ["Antes de entrar al santuario, la voz de Alba y el silencio de Nox esperan una respuesta.", "Before entering the shrine, Alba?s voice and Nox?s silence wait for an answer."],
    options: [["Responder con una canci?n", "Answer with a song"], ["Prometer que las estrellas volver?n", "Promise the stars will return"]],
    notes: ["Un ?ltimo destello ilumina tu camino.", "La promesa enciende el mismo destello en tu bufanda."],
    notesEn: ["One last spark lights your way.", "The promise kindles the same spark in your scarf."],
  },
];
function chapterChoice() {
  const choice = crossroads[stage];
  mode = "choice";
  panel(
    en() ? choice.title[1] : choice.title[0],
    '<p class="story-copy">' + (en() ? choice.text[1] : choice.text[0]) + "</p>" +
      '<div class="choices">' + choice.options.map((option, i) =>
        '<label class="choice"><input type="radio" name="story-choice" value="' + i + '"><span>' + (en() ? option[1] : option[0]) + "</span></label>"
      ).join("") + "</div>",
    [
      ["Confirmar elecci?n", () => {
        const selected = box.querySelector('input[name="story-choice"]:checked');
        if (!selected) {
          $("feedback").textContent = en() ? "Choose how Luma continues." : "Elige c?mo seguir? Luma.";
          return;
        }
        const picked = Number(selected.value);
        book.decisions[stage] = picked;
        lumen = Math.min(3, lumen + 1);
        book.resume.energy = lumen;
        persist();
        begin(stage + 1, book.resume);
        mode = "intro";
        const echo = en() ? choice.notesEn[picked] : choice.notes[picked];
        box.querySelector(".story-copy").insertAdjacentHTML("beforeend", '<strong class="choice-echo">? ' + echo + "</strong>");
      }],
    ],
    "? " + (en() ? "A CHOICE BETWEEN LIGHTS" : "UNA ELECCI?N ENTRE LUCES"),
  );
}
