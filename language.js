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
    "Your height is 115 and the wall is 180. Which value should you add with += to clear it?",
    "115 + 65 equals 180. The += operator stores the sum in the same variable.",
  ],
  [
    "Conditions",
    "You want to know whether hielo holds exactly the same value as the number 4. Which comparison returns true?",
    "=== compares both value and type. A single = assigns a value.",
  ],
  [
    "Loops",
    "Complete the for condition. Start at i = 0 and run the body four times.",
    "The counter goes through 0, 1, 2 and 3. At 4 the condition becomes false.",
  ],
  [
    "Arrays",
    "The saltos array contains 80, 115 and 180. Which index chooses the 180 jump?",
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
    "The unir(a, b) function must return the sum of both arguments. Which statement does that?",
    "With numbers, + adds the arguments. return passes that value to the caller of unir.",
  ],
];
const englishStory = [
  [
    "The day the sun stood still",
    "For generations, Alba brought the days and Nox protected the nights. Today the sun never finished rising. “Your sister is at the lighthouse, holding the dawn so it won’t fade,” Brizna explains. “Nox closed the path. I was his spark… and I ran when he needed me most.”",
    "Repair the two runes Alba left in the forest and cross the portal. Jump on shadows or shoot with X. Every three crystals restore one heart and charge Brizna’s light.",
  ],
  [
    "A voice in the ice",
    "Behind the frozen waterfall plays the three-note song Alba taught you. Her voice reaches through a rune: “Nox doesn’t want to destroy the day. He fears no one will look at his stars after dawn. Repair the lighthouse, Luma; don’t erase the night.”",
    "Disable the laser and rebuild the path. Dash through shadows and ride the moving platforms to new heights.",
  ],
  [
    "The last guardian",
    "“Nox and I were the same flame,” Brizna admits. “He mistook my fear for goodbye. If you can be afraid and keep going too, perhaps he’ll understand he isn’t alone.” Beyond the shrine, Alba holds three seals around the dawn.",
    "Recover the last two runes. Gather light for Brizna’s Pulse and prepare to free the lighthouse’s three seals.",
  ],
];
const englishMemories = [
  ["The forest message", "Alba", "“If you lit this rune, you’re on the right path. I wrote them to guide anyone coming to the lighthouse. Code isn’t a lock: it’s a promise that a path can be repaired.”"],
  ["The second note", "Alba", "“When one jump isn’t enough, find another way forward. I taught you to add because no one grows all at once. I still have some light; I’ll keep singing so you can find me.”"],
  ["The icy confession", "Nox", "“Alba came to talk, not to imprison me. I closed the doors before listening. When I stopped the sun, I trapped the dawn in her hands. I don’t know how to go back without losing everything I was.”"],
  ["A way back", "Alba", "“Every tile repeats the same signal. That was our song: one voice began and the other answered. Nox needs an answer too, even if he doesn’t know how to ask yet.”"],
  ["Brizna’s gift", "Brizna", "“Crystals hold small moments of courage. Mine, Alba’s and now yours. With three charges I can surround you with a pulse of light: use it when shadows close your path.”"],
  ["Before the lighthouse", "Alba", "“The seals don’t contain Nox; they contain his fear. Free all three and remember that a whole dawn also needs a night waiting for it.”"],
  ["Property of the sky", "Nox", "“You still use Alba’s language. She said a star wasn’t something I could own. Perhaps protecting never meant locking away.”"],
  ["Two conditions", "Alba", "“Light and courage only open the cage together. We did it, Luma. Now let Nox see inside the lighthouse: one choice remains and it must be his.”"],
  ["The space between lights", "Luma", "“I haven’t come to choose between sun and stars. I came to find my sister and show you neither needs to disappear for the other to shine.”"],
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
  "Restaura el amanecer. Comprende la noche.": "Restore the dawn. Understand the night.",
  "Teclado · Táctil · Guardado automático": "Keyboard · Touch · Autosave",
  "Nueva aventura": "New adventure",
  "✦ Amanecer restaurado · 9/9 runas": "✦ Dawn restored · 9/9 runes",
  "3 capítulos · 9 runas · Una aventura completa": "3 chapters · 9 runes · A complete adventure",
  "Capítulo ": "Chapter ",
  " / 3 · ": " / 3 · ",
  "/9 runas": "/9 runes",
  "El amanecer ha vuelto": "Dawn has returned",
  "Sello ": "Seal ",
  " / 3 · Rompe la defensa de Nox": " / 3 · Break Nox’s defenses",
  "Portal abierto · alcanza la siguiente isla": "Portal open · reach the next island",
  "Runa ": "Rune ",
  "/2 · ": "/2 · ",
  "Empezar de nuevo": "Start over",
  "Crear nueva aventura": "Create new adventure",
  "Conservar partida": "Keep current game",
  "Una nueva aventura crea otra disposición de cristales, sombras y ataques. Se reemplazará el progreso de la partida actual.": "A new adventure changes crystals, shadows and attacks. It replaces the progress of your current game.",
  "El idioma y los ajustes se conservarán.": "Language and settings will be kept.",
  "Restaura el portal del capítulo anterior.": "Restore the previous chapter’s portal.",
  "✓ COMPLETO": "✓ COMPLETE",
  "Sigue las señales de Alba y aprende a correr, saltar y lanzar destellos.": "Follow Alba’s signals and learn to run, jump and cast sparks.",
  "Domina el doble salto y el impulso entre hielo y plataformas móviles.": "Master double jump and dash among ice and moving platforms.",
  "Carga el Pulso de Brizna y libera los tres sellos del faro.": "Charge Brizna’s Pulse and free the three lighthouse seals.",
  "Seguir viaje": "Continue journey",
  RECUERDO: "MEMORY",
  "HABILIDADES, RECUERDOS Y CÓDIGO": "SKILLS, MEMORIES AND CODE",
  Destello: "Spark",
  "X · Dispara a las sombras": "X · Shoot the shadows",
  "Doble salto": "Double jump",
  "Salta de nuevo en el aire": "Jump again in midair",
  "Se aprende en el capítulo 1": "Learned in chapter 1",
  "Mayús · Atraviesa peligros": "Shift · Dash through danger",
  "Se aprende en el capítulo 2": "Learned in chapter 2",
  "Pulso de Brizna": "Brizna’s Pulse",
  "C · Consume tres cargas de luz": "C · Uses three light charges",
  "Se desbloquea en el capítulo 3": "Unlocked in chapter 3",
  SEMILLA: "SEED",
  "Restaura esta runa para recuperar su recuerdo.": "Restore this rune to recover its memory.",
  "Juega a tu manera": "Play your way",
  "Exploración elimina el daño de enemigos y golpes de Nox. Las caídas siempre devuelven al último punto de control.": "Exploration removes damage from enemies and Nox’s blows. Falls always return you to the last checkpoint.",
  "Guardado automático en este navegador": "Autosaved in this browser",
  "Movimiento reducido": "Reduced motion",
  "OBJETIVO ACTUAL": "CURRENT OBJECTIVE",
  " cristales": " crystals",
  " / 2 runas": " / 2 runes",
  " / 3 luz": " / 3 light",
  "Usa C para el Pulso de Brizna.": "Press C for Brizna’s Pulse.",
  "OBJETIVO DEL CAPÍTULO": "CHAPTER OBJECTIVE",
  SALTAR: "JUMP",
  DISPARAR: "SHOOT",
  ESPACIO: "SPACE",
  "Salto mejorado · Pulso de Brizna con C": "Jump upgraded · Brizna’s Pulse with C",
  "cristales encontrados": "crystals found",
  "Alba contesta con la segunda nota de la canción. Brizna despliega sus alas: «Tu doble salto ya está listo. La voz viene de las cumbres; ahora sabemos que Alba puede comunicarse a través de las runas».": "Alba answers with the song’s second note. Brizna spreads her wings: “Your double jump is ready. The voice comes from the peaks; now we know Alba can speak through the runes.”",
  "La bufanda de Luma arde con una luz serena. «Por eso Nox protegía la nieve con un láser», dice Brizna. «No quería herirnos; intentaba cerrar el camino. Tendrás que usar el impulso para seguir».": "Luma’s scarf glows with a calm light. “That’s why Nox guarded the snow with a laser,” Brizna says. “He didn’t want to hurt us; he was closing the path. You’ll have to dash to continue.”",
  "Caparazón agrietado · golpéala otra vez": "Shell cracked · strike it again",
  "Pulso de Brizna · disponible en el capítulo 3": "Brizna’s Pulse · available in chapter 3",
  "Reúne tres cargas de luz": "Gather three light charges",
  "PORTAL ABIERTO": "PORTAL OPEN",
  "PORTAL SELLADO": "PORTAL SEALED",
  BRIZNA: "BRIZNA",
  "«Cuando amanezca, ¿quién recordará las estrellas?» Nox alza el primer sello. Alba sigue cantando dentro del faro.": "“When dawn breaks, who will remember the stars?” Nox raises the first seal. Alba is still singing inside the lighthouse.",
  "Salta las ondas rojas. Cada cuatro impactos rompe un sello.": "Jump the red waves. Every four hits breaks a seal.",
  "El sello de la memoria": "The memory seal",
  "«Alba también intentó devolverme la luz», murmura Nox. La noche se agrieta y marcas rojas anuncian dónde caerán sus cometas.": "“Alba tried to bring back my light too,” Nox murmurs. The night cracks and red marks reveal where his comets will fall.",
  "Apártate de los anillos del suelo y aprovecha el segundo sello.": "Move away from the ground rings and break the second seal.",
  "La última noche": "The last night",
  "«Si rompes este sello no quedará nada de mí», teme Nox. Del otro lado, Alba responde: «Quedará el guardián que elegiste ser».": "“If you break this seal nothing will remain of me,” Nox fears. From the other side, Alba replies: “The guardian you chose to be will remain.”",
  "Combina salto, impulso y los tres tipos de ataque para liberar el último sello.": "Combine jumping, dashing and all three attack patterns to free the last seal.",
  "FASE ": "PHASE ",
  PULSO: "PULSE",
  "Las ondas bajas se saltan, las altas se esquivan sin saltar y los anillos avisan dónde caerá un cometa. Volverás al principio del sello actual.": "Jump low waves, stay grounded under high ones and avoid the comet rings. You’ll return to the start of the current seal.",
  "Una última elección": "One last choice",
  "Abrir el faro": "Open the lighthouse",
  "EL PACTO DEL FARO": "THE LIGHTHOUSE PACT",
  "Los sellos caen, pero Luma no dispara. Alba baja la luz hasta dejarla entre los tres. «No he esperado tanto para elegir quién debe desaparecer», dice.": "The seals fall, but Luma doesn’t shoot. Alba lowers the light between the three of them. “I haven’t waited this long to choose who must disappear,” she says.",
  "«¿Y si el amanecer me olvida?»": "“What if the dawn forgets me?”",
  "Alba:": "Alba:",
  "«Entonces enciende tú el faro cada noche y haz que te encuentre».": "“Then light the beacon every night and let it find you.”",
  "El faro abre sus puertas. Alba abraza a Luma mientras Brizna dibuja la primera constelación del nuevo cielo. Nox deja pasar el sol y, por primera vez, no aparta la mirada.": "The lighthouse opens its doors. Alba hugs Luma while Brizna draws the first constellation in the new sky. Nox lets the sun through and, for the first time, doesn’t look away.",
  "Desde entonces, Alba despierta la luz y Nox la acompaña hasta las estrellas. Las islas ya no viven en un ocaso eterno: cada día tiene un final, y cada noche, un guardián que sabe volver.": "Since then, Alba wakes the light and Nox follows it to the stars. The isles no longer live in endless dusk: every day has an ending, and every night, a guardian who knows the way home.",
  runas: "runes",
  semilla: "seed",
  "Aventura de Luma entre islas flotantes": "Luma’s adventure among the floating isles",
  "Controles táctiles": "Touch controls",
  Izquierda: "Left",
  Derecha: "Right",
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
  document.querySelector(".tagline").textContent = tr("Restaura el amanecer. Comprende la noche.");
  document.querySelector(".title-help").textContent = tr("Teclado · Táctil · Guardado automático");
  $("newGame").textContent = tr("Nueva aventura");
  $("language").textContent = en() ? "Español" : "English";
  document
    .querySelectorAll(".start button[data-menu]")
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
    pulse: "Pulso de Brizna",
    left: "Izquierda",
    right: "Derecha",
  })) {
    const b = $(id);
    b.title = tr(key);
    b.setAttribute("aria-label", tr(key));
  }
  $("screen").setAttribute("aria-label", tr("Aventura de Luma entre islas flotantes"));
  document.querySelector("footer").setAttribute("aria-label", tr("Controles táctiles"));
}
function toggleLanguage() {
  book.lang = en() ? "es" : "en";
  persist();
  applyLanguage();
  if (box.open) settings();
  else home();
}
$("language").onclick = toggleLanguage;
