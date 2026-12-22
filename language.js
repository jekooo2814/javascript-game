// Los nombres dentro de los fragmentos de código son iguales en ambos idiomas.
const englishTasks = [
  [
    "Light the bridge",
    "A boolean variable can be true or false. Turn on the bridge by selecting the true value.",
    "true switches on the light platforms.",
  ],
  [
    "Jump higher",
    "Your jump reaches 115 pixels. The wall is 150 pixels high. Add enough power to clear it.",
    "The += operator adds a value and stores the sum.",
  ],
  [
    "Ice laser",
    "The laser turns on when the condition is true. Choose a comparison that returns false.",
    "4 is greater than 3. Look for a false comparison.",
  ],
  [
    "Build the path",
    "Each iteration makes one tile. You need exactly four. The counter starts at zero.",
    "The values of i must be 0, 1, 2 and 3.",
  ],
  [
    "Recover your leap",
    "The first element of an array has index 0. Select the jump height of 180 pixels.",
    "The third element is two positions after the first.",
  ],
  [
    "Power the portal",
    "This function takes a number and returns three times its value. Generate exactly 12 units of energy.",
    "Multiply each option by 3.",
  ],
];
const englishLabs = [
  [
    "Variables",
    "Use let to declare a variable called luz and set it to true.",
    "let creates a variable that can be reassigned. true is a boolean with no quotation marks.",
  ],
  [
    "Operators",
    "Your height is 115. Write one statement using += to reach 180.",
    "115 + 65 equals 180. The += operator stores the sum in the same variable.",
  ],
  [
    "Conditions",
    "Compare hielo with 4. The result should be true if both are strictly equal.",
    "=== compares both value and type. A single = assigns a value.",
  ],
  [
    "Loops",
    "Complete the for condition. Start at i = 0 and run the body four times.",
    "The counter goes through 0, 1, 2 and 3. At 4 the condition becomes false.",
  ],
  [
    "Arrays",
    "Access the last element of the saltos array containing 80, 115 and 180.",
    "Indices start at zero. The last index is the length minus one.",
  ],
  [
    "Functions",
    "Call carga with the number that produces 12. Remember that it multiplies by three.",
    "Arguments go inside parentheses. return passes the result back to the caller.",
  ],
  [
    "Objects",
    "Nox keeps the dawn inside an object. Read the sol property using dot notation.",
    "Use a dot followed by the name of the property you need.",
  ],
  [
    "Logic",
    "To unlock the cage, require both luz and valor to be true. Use logical AND.",
    "With boolean values, && returns true only when both sides are true.",
  ],
  [
    "Return values",
    "Complete the function body with a statement returning the sum of a and b.",
    "With numbers, + adds the arguments. return passes that value to the caller of unir.",
  ],
];
const englishStory = [
  [
    "The day the sun stood still",
    "“Wake up, Luma. I’m Brizna, the last spark of the lighthouse. Nox has locked away the dawn. Your sister Alba is still inside, holding the light in her hands.”",
    "Find both JS runes and cross the portal. Jump on shadows or shoot with X. Collect three crystals to recover one heart.",
  ],
  [
    "A voice in the ice",
    "A melody drifts from behind the frozen waterfall. It’s the song Alba taught you. Between two notes you hear her voice. “Nox used to guard the lighthouse. He thinks the dawn will erase his night forever.”",
    "Disable the laser and rebuild the path. Jump again in midair to reach higher platforms.",
  ],
  [
    "The last guardian",
    "“I’m afraid of the dark too,” Brizna admits. “But without the night I would never have seen my own light.” The sanctuary shakes. Only two runes stand between Luma and Alba’s prison.",
    "Charge the portal to face Nox. Dash through the shadows.",
  ],
];
const phrases = {
  "Bosque del ocaso": "Duskwood",
  "Cumbres de hielo": "Frost Peaks",
  "Santuario lunar": "Moon Shrine",
  "Islas del Ocaso": "Isles of Dusk",
  "Comenzar aventura": "Start adventure",
  Continuar: "Continue",
  "Volver a jugar": "Play again",
  Ajustes: "Settings",
  Capítulos: "Chapters",
  "Diario de Luma": "Luma’s journal",
  "MAPA DE LAS ISLAS": "ISLAND MAP",
  BLOQUEADO: "LOCKED",
  Volver: "Back",
  "HABILIDADES Y CÓDIGO": "SKILLS AND CODE",
  "Destello · X para disparar": "Spark · press X to shoot",
  "Doble salto · vuelve a saltar en el aire":
    "Double jump · jump again in midair",
  "Doble salto · capítulo 1": "Double jump · chapter 1",
  "Impulso · Mayús para cruzar peligros": "Dash · use Shift to cross hazards",
  "Impulso · capítulo 2": "Dash · chapter 2",
  "El modo exploración te protege del daño de los enemigos y de Nox. Si caes, vuelves al último punto de control.":
    "Exploration mode protects you from enemies and Nox. If you fall, you return to your last checkpoint.",
  "El progreso se guarda en este navegador.":
    "Progress is saved in this browser.",
  Sonido: "Sound",
  Sí: "Yes",
  Exploración: "Exploration",
  Pausa: "Pause",
  "Pantalla completa": "Fullscreen",
  Disparo: "Shoot",
  Impulso: "Dash",
  Salto: "Jump",
  "Tu código": "Your code",
  "Escribe aquí tu código": "Write your code here",
  "A y D o flechas para correr. Espacio para saltar. Mantén X para disparar. Pulsa J para abrir el diario.":
    "Run with A and D or the arrow keys. Press Space to jump. Hold X to shoot. Press J to open your journal.",
  cristales: "crystals",
  runas: "runes",
  Seguir: "Resume",
  Diario: "Journal",
  "Reiniciar capítulo": "Restart chapter",
  Portada: "Title screen",
  MOVER: "MOVE",
  "ESPACIO   SALTAR": "SPACE   JUMP",
  "Entrar al mundo": "Enter world",
  CAPÍTULO: "CHAPTER",
  "Puente activo": "Bridge activated",
  "Doble salto · pulsa salto dos veces": "Double jump · press jump twice",
  "Impulso · Mayús o »": "Dash · Shift or »",
  "Ruta construida": "Path built",
  "Salto mejorado": "Jump upgraded",
  "Portal cargado": "Portal charged",
  "Impulso · disponible en el capítulo 2": "Dash · available in chapter 2",
  "Portal restaurado": "Portal restored",
  " de ": " of ",
  "runas activadas": "runes activated",
  "Brizna despliega sus alas. «Te regalo un segundo salto. Vamos a buscar a Alba al otro lado de la nieve».":
    "Brizna spreads her wings. “Here’s a second jump for you. Let’s find Alba beyond the snow.”",
  "Un destello rojo brota de la bufanda de Luma. «Con este impulso hasta las sombras te dejarán pasar».":
    "A red spark flies from Luma’s scarf. “Now you can dash straight through the shadows.”",
  "Siguiente capítulo": "Next chapter",
  "Sin vidas": "Out of hearts",
  "Vuelve a intentarlo desde la última terminal activada.":
    "Try again from the last active terminal.",
  Reintentar: "Retry",
  "Reiniciar nivel": "Restart level",
  "Nox, señor del eclipse": "Nox, Lord of the Eclipse",
  "«Cuando amanezca, ¿quién recordará las estrellas?» Nox despliega tres sellos alrededor del faro. Dentro, Alba todavía canta.":
    "“When dawn breaks, who will remember the stars?” Nox casts three seals around the lighthouse. Inside, Alba is still singing.",
  "Mira a la derecha y mantén X o ✧ para disparar. Salta sobre las ondas rojas o atraviésalas con Mayús. Cada cuatro impactos podrás deshacer un sello.":
    "Face right and hold X or ✧ to shoot. Jump over the red waves or dash through them with Shift. Every four hits you can break a seal.",
  "Enfrentarse a Nox": "Face Nox",
  "EL FARO": "THE LIGHTHOUSE",
  "El eclipse avanza": "The eclipse deepens",
  "Espera el destello rojo y salta cuando la onda se acerque.":
    "Watch for the red flash and jump as the wave approaches.",
  "Activar exploración": "Enable exploration",
  "La primera mañana": "The first morning",
  "Alba sale del faro y abraza a Luma. «El cielo tiene sitio para los dos». Brizna lleva la última estrella al otro lado de las montañas. Nox la sigue y, por primera vez, deja que llegue el día.":
    "Alba steps out of the lighthouse and hugs Luma. “There’s room for both of us in the sky.” Brizna takes the last star over the mountains. Nox follows her and, for the first time, lets the day begin.",
  "Al atardecer la estrella vuelve. Y Nox, que ya no tiene miedo, enciende cada noche el faro.":
    "At sunset the star returns. And Nox, no longer afraid, lights the beacon every night.",
  "Volver a la portada": "Return to title",
  "FIN   /   LUMA": "THE END   /   LUMA",
  RUNAS: "RUNES",
  CRISTALES: "CRYSTALS",
  LEE: "READ",
  ESCRIBE: "WRITE",
  Comprobar: "Check",
  Pista: "Hint",
  "Runa restaurada": "Rune restored",
};
for (const key of [
  "Bosque del ocaso",
  "Cumbres de hielo",
  "Santuario lunar",
  "Islas del Ocaso",
])
  phrases[key.toUpperCase()] = phrases[key].toUpperCase();
const phraseKeys = Object.keys(phrases).sort((a, b) => b.length - a.length);
function en() {
  return book.lang === "en";
}
function tr(s) {
  if (!en()) return s;
  if (Object.hasOwn(phrases, s)) return phrases[s];
  for (const key of phraseKeys)
    if (s.includes(key)) s = s.replaceAll(key, phrases[key]);
  return s;
}
function applyLanguage() {
  document.documentElement.lang = en() ? "en" : "es";
  document.title = "Luma · " + tr("Islas del Ocaso");
  document.querySelector(".sub").textContent = tr("Islas del Ocaso");
  $("language").textContent = en() ? "Español" : "English";
  document
    .querySelectorAll(".start button:not(#start)")
    .forEach(
      (el, i) =>
        (el.lastChild.textContent = tr(
          ["Capítulos", "Diario de Luma", "Ajustes"][i],
        )),
    );
  for (const [id, key] of Object.entries({
    pause: "Pausa",
    sound: "Sonido",
    full: "Pantalla completa",
    fire: "Disparo",
    jump: "Salto",
    dash: "Impulso",
  })) {
    const b = $(id);
    b.title = tr(key);
    b.setAttribute("aria-label", tr(key));
  }
}
function toggleLanguage() {
  book.lang = en() ? "es" : "en";
  persist();
  applyLanguage();
  if (box.open) settings();
  else home();
}
$("language").onclick = toggleLanguage;
