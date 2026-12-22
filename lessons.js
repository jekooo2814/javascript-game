const tasks = [
  [
    "Enciende el puente",
    "Una variable booleana puede valer true (verdadero) o false (falso). Activa el puente con el valor verdadero.",
    "let puente = ___;",
    ["false", "true", "0"],
    1,
    "true enciende las plataformas de luz.",
  ],
  [
    "Un salto más alto",
    "Ahora saltas 115 píxeles. La pared mide 150. Suma el impulso que te permita superarla.",
    "let altura = 115;\naltura += ___;",
    ["15", "30", "65"],
    2,
    "El operador += suma y guarda el resultado.",
  ],
  [
    "Láser de hielo",
    "El láser se enciende si la condición es verdadera. Elige la comparación que dé false.",
    "let hielo = 4;\nlet laser = hielo ___ 3;",
    ["<", ">", "!=="],
    0,
    "4 es mayor que 3. Busca una comparación falsa.",
  ],
  [
    "Construye la ruta",
    "Cada vuelta crea una baldosa. Necesitas exactamente cuatro. El contador empieza en cero.",
    "for (let i=0; i < ___; i++) {\n  crearBaldosa();\n}",
    ["3", "4", "5"],
    1,
    "Los valores de i deben ser 0, 1, 2 y 3.",
  ],
  [
    "Recupera el impulso",
    "El índice del primer elemento de un array es 0. Selecciona la altura de 180 píxeles.",
    "const saltos = [80, 115, 180];\nlet altura = saltos[___];",
    ["1", "0", "2"],
    2,
    "El tercer elemento está dos posiciones después del primero.",
  ],
  [
    "Alimenta el portal",
    "Una función recibe un número y devuelve su triple. Obtén exactamente 12 unidades de energía.",
    "function carga(n) {\n  return n * 3;\n}\nlet energia = carga(___);",
    ["4", "6", "3"],
    0,
    "Multiplica cada opción por 3.",
  ],
];
// Cada prueba acepta un fragmento acotado de JS. Nunca se ejecuta texto arbitrario.
const labs = [
  [
    "Variables",
    "Declara la variable luz con let y asígnale el valor verdadero.",
    "let luz = …;",
    "let luz = true;",
    (s) => /^let luz\s*=\s*true$/.test(s),
    "let crea una variable que puedes reasignar. true es un booleano, sin comillas.",
  ],
  [
    "Operadores",
    "Tienes 115 de altura y la pared mide 180. ¿Qué valor debes sumar con += para superarla?",
    "altura += …;",
    "altura += 65;",
    (s) => /^altura\s*\+=\s*65$/.test(s),
    "115 + 65 da 180. += guarda la suma en la misma variable.",
  ],
  [
    "Condiciones",
    "Quieres saber si hielo contiene exactamente el mismo valor que el número 4. ¿Qué comparación devuelve true?",
    "hielo … 4",
    "hielo === 4",
    (s) => /^hielo\s*===\s*4$/.test(s),
    "=== compara el valor y el tipo. El signo = por sí solo asigna un valor.",
  ],
  [
    "Bucles",
    "Completa la condición del for. Con i empezando en 0, haz que el cuerpo se ejecute cuatro veces.",
    "for (let i=0; …; i++)",
    "i < 4",
    (s) => /^i\s*(<\s*4|<=\s*3)$/.test(s),
    "El contador recorre 0, 1, 2 y 3. Al llegar a 4 la condición deja de cumplirse.",
  ],
  [
    "Arrays",
    "El array saltos contiene 80, 115 y 180. ¿Qué índice elige el salto de 180?",
    "saltos[…]",
    "saltos[2]",
    (s) => /^saltos\s*\[\s*(2|saltos\.length\s*-\s*1)\s*\]$/.test(s),
    "Los índices empiezan en cero. El último índice siempre es la longitud menos uno.",
  ],
  [
    "Funciones",
    "Llama a carga con el número que devuelve 12. Recuerda que multiplica por tres.",
    "carga(…)",
    "carga(4)",
    (s) => /^carga\s*\(\s*4\s*\)$/.test(s),
    "Los argumentos van entre paréntesis. return devuelve el resultado al código que llamó a la función.",
  ],
  [
    "Objetos",
    "Nox guarda el amanecer en un objeto. Accede a la propiedad sol con un punto.",
    "const cielo = { sol: true };",
    "cielo.sol",
    (s) => /^cielo\s*\.\s*sol$/.test(s),
    "El punto permite leer una propiedad por su nombre.",
  ],
  [
    "Lógica",
    "Para abrir la jaula, exige que luz y valor sean verdaderos a la vez. Usa el operador Y lógico.",
    "luz … valor",
    "luz && valor",
    (s) => /^(luz\s*&&\s*valor|valor\s*&&\s*luz)$/.test(s),
    "Cuando trabajas con booleanos, && solo da true si ambos son verdaderos.",
  ],
  [
    "Retorno",
    "La función unir(a, b) debe devolver la suma de sus dos argumentos. ¿Qué instrucción lo hace?",
    "function unir(a,b) { … }",
    "return a + b;",
    (s) => /^return\s+(a\s*\+\s*b|b\s*\+\s*a)$/.test(s),
    "Con números, + suma los dos argumentos. return entrega ese valor a quien llamó a unir.",
  ],
];

function terminal(g) {
  practice(g.id, () => activate(g));
}
function practice(id, done) {
  mode = "code";
  let [topic, desc, template, example, test, explain] = labs[id];
  if (en()) [topic, desc, explain] = englishLabs[id];
  // Las nueve runas usan las alternativas de tareas, sin campo de texto.
  let options, correct, hint;
  if (tasks[id]) {
    [, desc, , options, correct, hint] = tasks[id];
    if (en()) [desc, , hint] = englishTasks[id];
  } else {
    const sets = [
      { desc: en() ? "Nox keeps the dawn inside an object. Which expression reads its property?" : "Nox guarda el amanecer dentro de un objeto. ?Qu? expresi?n lee su propiedad?", options: ["sol.dia", "sol(dia)", "dia.sol"], correct: 0, hint: en() ? "Use a dot and the exact property name." : "Usa un punto y el nombre exacto de la propiedad." },
      { desc: en() ? "To unlock the cage, both luz and valor must be true. Which condition works?" : "Para abrir la jaula, luz y valor deben ser verdaderos a la vez. ?Qu? condici?n funciona?", options: ["luz || valor", "luz && valor", "!luz && valor"], correct: 1, hint: en() ? "&& returns true only when both sides are true." : "&& solo devuelve true cuando ambos lados son verdaderos." },
      { desc: en() ? "unir(a, b) must return the sum of both arguments. Which option does it?" : "unir(a, b) debe devolver la suma de ambos argumentos. ?Qu? opci?n lo consigue?", options: ["a + b", "return a + b;", "console.log(a + b);"], correct: 1, hint: en() ? "return sends the sum back to whoever called unir." : "return entrega la suma a quien llam? a unir." },
    ][id - 6];
    ({ desc, options, correct, hint } = sets);
  }
  function check() {
    const choice = box.querySelector('input[name="rune-answer"]:checked');
    if (!choice) {
      $("feedback").textContent = en() ? "Choose an option first." : "Elige una opci?n antes de comprobar.";
      return;
    }
    if (Number(choice.value) !== correct) {
      $("feedback").textContent = hint;
      choice.closest("label").classList.add("wrong");
      choice.disabled = true;
      note(42);
      return;
    }
    note(79);
    panel(
      "Runa restaurada",
      "<pre></pre><p>" + explain + "</p>",
      [["Continuar", done]],
      "? " + topic.toUpperCase(),
    );
    box.querySelector("pre").textContent = example;
  }
  panel(
    topic,
    "<p>" + desc + '</p><pre></pre><div class="choices" role="radiogroup" aria-label="' +
      (en() ? "Choose an answer" : "Elige una respuesta") + '">' +
      options.map((value, i) =>
        '<label class="choice"><input type="radio" name="rune-answer" value="' + i + '"><span>' + value + '</span></label>'
      ).join("") + "</div>",
    [
      ["Comprobar", check],
      ["Pista", () => { $("feedback").textContent = hint; }],
    ],
    "RUNAS JS / 0" + (id + 1) + " ? ELIGE",
  );
  box.querySelector("pre").textContent = template;
  box.querySelector("input").focus();
}
