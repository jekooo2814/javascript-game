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
    "Tienes 115 de altura. Escribe una única instrucción con += para llegar a 180.",
    "altura += …;",
    "altura += 65;",
    (s) => /^altura\s*\+=\s*65$/.test(s),
    "115 + 65 da 180. += guarda la suma en la misma variable.",
  ],
  [
    "Condiciones",
    "Escribe una comparación entre hielo y 4 que dé true si ambos son idénticos.",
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
    "Escribe el acceso al último elemento del array saltos que contiene 80, 115 y 180.",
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
    "Completa el cuerpo de la función con una instrucción que devuelva la suma de a y b.",
    "function unir(a,b) { … }",
    "return a + b;",
    (s) => /^return\s+(a\s*\+\s*b|b\s*\+\s*a)$/.test(s),
    "Con números, + suma los dos argumentos. return entrega ese valor a quien llamó a unir.",
  ],
];
function terminal(g) {
  mode = "code";
  let [title, desc, code, opts, correct, hint] = tasks[g.id];
  if (en()) [title, desc, hint] = englishTasks[g.id];
  panel(
    title,
    "<p>" + desc + "</p><pre></pre>",
    opts.map((value, i) => [
      value,
      () => {
        if (i !== correct) {
          $("feedback").textContent = hint;
          note(40);
          return;
        }
        practice(g.id, () => activate(g));
      },
    ]),
    "RUNAS JS    /   0" + (g.id + 1) + "   ·   LEE",
  );
  box.querySelector("pre").textContent = code;
}
function practice(id, done) {
  mode = "code";
  let [topic, desc, template, example, test, explain] = labs[id];
  if (en()) [topic, desc, explain] = englishLabs[id];
  function check() {
    let source = $("answer").value.trim().replace(/;$/, "").trim();
    if (!test(source)) {
      $("feedback").textContent = en()
        ? "Check the names and operators. Follow the format in the example."
        : "Revisa los nombres y los operadores. Usa la forma indicada en el ejemplo.";
      note(42);
      return;
    }
    note(79);
    panel(
      "Runa restaurada",
      "<pre></pre><p>" + explain + "</p>",
      [["Continuar", done]],
      "✦   " + topic.toUpperCase(),
    );
    box.querySelector("pre").textContent = source;
  }
  panel(
    topic,
    "<p>" +
      desc +
      '</p><pre></pre><input aria-label="Tu código" autocomplete="off" autocapitalize="off" spellcheck="false" id="answer" placeholder="Escribe aquí tu código">',
    [
      ["Comprobar", check],
      [
        "Pista",
        () => {
          $("feedback").textContent =
            explain +
            (en() ? " Valid example → " : " Ejemplo válido → ") +
            example;
        },
      ],
    ],
    "RUNAS JS    /   0" + (id + 1) + "   ·   ESCRIBE",
  );
  box.querySelector("pre").textContent = template;
  $("answer").onkeydown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      check();
    }
  };
  if (innerHeight > 600) $("answer").focus();
}
