const valley = new Image();
valley.src = "assets/valley.png";
const story = [
  [
    "El día que se detuvo el sol",
    "«Luma, despierta. Soy Brizna, la última chispa del faro. Nox ha encerrado el amanecer. Tu hermana Alba sigue dentro, sujetando la luz con sus dos manos.»",
    "Busca las dos runas JS y cruza el portal. Salta sobre las sombras o dispara con X. Cada tres cristales recuperas un corazón.",
  ],
  [
    "Una voz en el hielo",
    "Tras la cascada helada suena una melodía. Es la canción que Alba te enseñó. Entre dos notas escuchas su voz. «Nox era el guardián del faro. Cree que el amanecer borrará su noche para siempre».",
    "Desactiva el láser y reconstruye el camino. Ahora puedes volver a saltar en el aire.",
  ],
  [
    "El último guardián",
    "«Yo también le tengo miedo a la oscuridad», confiesa Brizna. «Pero sin la noche nunca habría visto mi propia luz». El santuario se estremece. Dos runas separan a Luma de la prisión de Alba.",
    "Recarga el portal para enfrentarte a Nox. Usa el impulso para atravesar las sombras.",
  ],
];
let homeScreen = true,
  boss = null,
  shots = [],
  dashLeft = 0,
  cooldown = 0,
  airJump = true,
  fireWait = 0;
let book = {
  chapter: 0,
  unlocked: 0,
  best: [0, 0, 0],
  learned: [],
  resume: null,
  assist: false,
  muted: false,
  won: false,
};
try {
  Object.assign(book, JSON.parse(localStorage.lumaJourney || "{}"));
} catch {}
mute = book.muted;
function persist() {
  try {
    localStorage.lumaJourney = JSON.stringify(book);
  } catch {}
}
function updatePrefs() {
  book.muted = mute;
  $("sound").textContent = mute ? "×" : "♫";
  persist();
}
function has(id) {
  return book.learned.includes(id);
}
function learn(id) {
  if (!has(id)) book.learned.push(id);
  persist();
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
  keys = {};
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
  updatePrefs();
}
function panel(title, body, buttons, tag = "LUMA   ✦   ISLAS DEL OCASO") {
  title = tr(title);
  tag = tr(tag);
  body = tr(body);
  keys = {};
  jumpTime = 0;
  box.innerHTML =
    "<small>" +
    tag +
    "</small><h2>" +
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
    b.className = "chapter";
    b.disabled = i > book.unlocked;
    b.innerHTML = tr(
      "<small>0" +
        (i + 1) +
        "  /  " +
        (b.disabled ? "BLOQUEADO" : "♦ " + book.best[i] + " CRISTALES") +
        "</small>" +
        name,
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
    "<p>✧ Destello · X para disparar<br>" +
      (has(1)
        ? "✧ Doble salto · vuelve a saltar en el aire"
        : "◇ Doble salto · capítulo 1") +
      "<br>" +
      (has(2)
        ? "✧ Impulso · Mayús para cruzar peligros"
        : "◇ Impulso · capítulo 2") +
      "</p><small>RUNAS   " +
      book.learned.length +
      ' / 9</small><div id="notes"></div>',
    [["Volver", back]],
    "✦   HABILIDADES Y CÓDIGO",
  );
  labs.forEach(([topic, , , example, , explain], i) => {
    if (en()) [topic, , explain] = englishLabs[i];
    const d = document.createElement("details");
    d.innerHTML =
      "<summary>" +
      (has(i) ? "✦ " : "◇ ") +
      topic +
      "</summary><pre></pre><p>" +
      explain +
      "</p>";
    d.querySelector("pre").textContent = example;
    $("notes").append(d);
  });
}
function settings() {
  mode = "list";
  panel(
    "Ajustes",
    "<p>El modo exploración te protege del daño de los enemigos y de Nox. Si caes, vuelves al último punto de control.</p><p>El progreso se guarda en este navegador.</p>",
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
      ["Volver", homeScreen ? home : pause],
    ],
  );
}
function pause() {
  mode = "pause";
  panel(
    "Pausa",
    "<p>A y D o flechas para correr. Espacio para saltar. Mantén X para disparar. Pulsa J para abrir el diario.</p><p>" +
      count() +
      " / " +
      stars.length +
      " cristales   ·   " +
      gates.filter((g) => g.on).length +
      " / 2 runas</p>",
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
  load(i);
  homeScreen = false;
  $("title").hidden = true;
  $("pause").hidden = false;
  started = true;
  book.chapter = i;
  if (save) {
    gates.slice(0, save.n).forEach((g) => enable(g));
    stars.forEach((s, j) => (s.taken = save.items.includes(j)));
    respawn();
    inv = 2;
    if (save.arena) {
      enterBoss();
      return;
    }
  } else {
    book.resume = { n: 0, items: [] };
    persist();
  }
  mode = "intro";
  const [title, text, goal] = (en() ? englishStory : story)[i];
  panel(
    title,
    "<p>" +
      text +
      "</p><p>" +
      goal +
      "</p><small>← →   MOVER   ·   ESPACIO   SALTAR</small><p></p>",
    [
      ["Entrar al mundo", () => box.close()],
      ["Portada", home],
    ],
    "CAPÍTULO 0" + (i + 1) + "   /   " + worlds[i].toUpperCase(),
  );
}
$("start").onclick = () => {
  wake();
  begin(book.won && !book.resume ? 0 : book.chapter, book.resume);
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
  };
  learn(g.id);
  box.close();
  burst(g.x, g.y - 40, "#60fff1");
  say(
    [
      "Puente activo",
      "Doble salto · pulsa salto dos veces",
      "Impulso · Mayús o »",
      "Ruta construida",
      "Salto mejorado",
      "Portal cargado",
    ][g.id],
  );
  [64, 71, 76].forEach((a, i) => note(a, 0.45, 0.12, "triangle", i * 0.1));
}
function finish() {
  mode = "end";
  book.best[stage] = Math.max(book.best[stage], count());
  if (stage === 2) {
    book.resume.arena = true;
    persist();
    enterBoss();
    return;
  }
  book.unlocked = Math.max(book.unlocked, stage + 1);
  book.chapter = stage + 1;
  book.resume = { n: 0, items: [] };
  persist();
  panel(
    "Portal restaurado",
    "<p>" +
      count() +
      " de " +
      stars.length +
      " cristales · 2 runas activadas</p><p>" +
      [
        "Brizna despliega sus alas. «Te regalo un segundo salto. Vamos a buscar a Alba al otro lado de la nieve».",
        "Un destello rojo brota de la bufanda de Luma. «Con este impulso hasta las sombras te dejarán pasar».",
      ][stage] +
      "</p>",
    [
      ["Siguiente capítulo", () => begin(stage + 1)],
      ["Portada", home],
    ],
  );
  [60, 64, 67, 72, 76, 79, 84].forEach((a, i) =>
    note(a, 0.6, 0.12, "triangle", i * 0.12),
  );
}
