# Luma · Islas del Ocaso

**[Jugar en el navegador / Play in your browser](https://jekooo2814.github.io/javascript-game/)**

[English](#english) · [Descargar el proyecto / Download ZIP](https://github.com/jekooo2814/javascript-game/archive/refs/heads/main.zip) · [Repositorio / Repository](https://github.com/jekooo2814/javascript-game)

Cambia entre español e inglés en la portada o en Ajustes. Para crear una versión de un solo archivo con todos los recursos, ejecuta `python3 portable.py`.

![Luma y Brizna ante el faro](assets/cover.png)

Luma busca a su hermana Alba en un reino donde nunca amanece. Una aventura completa de tres capítulos, nueve runas de JavaScript y un duelo de tres fases enlaza plataformas, combate y una historia sobre el valor de la luz y la noche. Cada runa recupera un recuerdo de Alba, Brizna o Nox; el diario conserva los recuerdos y las lecciones aprendidas.

## Cómo jugar

Descarga el ZIP del repositorio, descomprímelo y abre `index.html` en un navegador moderno. El juego incluye los gráficos, la fuente y el sintetizador de música. Puedes jugar sin conexión.

Para desarrollar y probar con un origen estable, ejecuta `python3 -m http.server 3000 --bind 127.0.0.1` en esta carpeta y abre [localhost](http://127.0.0.1:3000/).

| Acción | Teclado | Pantalla táctil |
|---|---|---|
| Correr | A / D o ← / → | ‹ / › |
| Saltar | W, ↑ o espacio | ↑ |
| Lanzar destellos | Mantén X | Mantén ✧ |
| Doble salto | Salta de nuevo en el aire tras la segunda runa | ↑ en el aire |
| Impulso | Mayús tras la tercera runa | » |
| Pulso de Brizna | C tras la quinta runa, con tres cargas | ✦ |
| Pausa | Esc o P | Ⅱ |
| Diario | J | Pausa → Diario |

Cada tres cristales recuperas un corazón. Los cristales y las sombras derrotadas cargan el **Pulso de Brizna**, que elimina enemigos cercanos y daña a Nox. Además de las sombras terrestres aparecen polillas móviles y caparazones que necesitan dos destellos (o un pisotón, impulso o Pulso). Hay plataformas móviles que transportan a Luma en los capítulos avanzados.

Cada aventura tiene una **semilla reproducible de seis cifras** que varía cristales, fases de patrulla y patrones de Nox sin cambiar la geometría diseñada de los saltos. Al continuar conservas la misma disposición; **Nueva aventura** genera otra. El diario muestra la semilla de la partida.

También puedes activar **Exploración** en Ajustes para evitar el daño de enemigos y golpes de Nox, o **Movimiento reducido** para simplificar partículas, animaciones y vibración de cámara. El juego guarda automáticamente capítulos, runas, semilla, preferencias, carga y último sello completado en la clave localStorage `lumaJourney`. Otro navegador o dirección web tendrá su propia partida. Si el almacenamiento está bloqueado, podrás jugar durante la sesión actual.

En el faro, las ondas bajas se saltan, las altas se esquivan sin saltar y los anillos anuncian dónde caerán los cometas. Completar un sello crea un punto de control; perder reinicia únicamente el sello actual. El desenlace incluye dos escenas y un epílogo visual con Luma, Alba, Brizna y Nox.

## Aprender con el juego

| Tramo | JavaScript | Resultado |
|---|---|---|
| Bosque del ocaso | Booleanos y asignación con suma | Enciende un puente y mejora el salto |
| Cumbres de hielo | Comparaciones y bucles | Desactiva un láser, desbloquea el impulso y crea baldosas |
| Santuario lunar | Índices de arrays y funciones | Recupera altura y alimenta el portal |
| El faro | Objetos, lógica y retorno de funciones | Rompe tres sellos durante el duelo |

Las seis primeras runas combinan lectura y escritura. Las tres últimas piden escribir código directamente. Cada ejercicio comprueba una forma concreta mediante una expresión regular y admite espacios opcionales y punto y coma final. Algunas soluciones equivalentes quedan fuera de ese formato. Consulta **Pista** para ver el patrón. Los fragmentos se validan sin ejecutar código del usuario.

## Modificar Luma

- `world.js` contiene la simulación a 120 pasos por segundo, el audio, las colisiones y el combate. En `load`, cada plataforma se define con tres números que indican su posición horizontal, altura desde arriba y ancho.
- `game.js` dibuja la escena en Canvas, lee los controles y avanza el reloj del juego.
- `lessons.js` contiene las preguntas, ejemplos, validadores y explicaciones del diario.
- `menu.js` controla la historia, los menús, las habilidades y el guardado.
- `language.js` contiene las traducciones al inglés.
- `index.html` y `style.css` definen la portada, los botones y la adaptación a móviles.

Como primer experimento, busca `fireWait = 0.32` en `world.js`. Cambia el intervalo a `0.16`, recarga la página y mantén X. ¿Cuántos proyectiles puedes lanzar ahora por segundo?

## Pruebas

Con Python 3 instalado, desde la raíz del proyecto ejecuta

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/check.py
```

Puedes indicar la ruta a tu Chromium local en la variable de entorno `CHROMIUM`. La prueba inicia un servidor temporal en la máquina local. Recorre los tres capítulos, los nueve retos, los nueve recuerdos, los tres sellos y el final con las físicas del juego en español e inglés, con escritorio y móvil. Comprueba además semillas y aleatoriedad, plataformas móviles, caparazones, Pulso, guardado, reintentos, telegrafiado de Nox, menús y geometría táctil. `tests/mechanics.js` contiene las comprobaciones aisladas de mecánica; `tests/campaign.js` recorre la campaña. Para probar otras semillas: `SEEDS="42,7331,65537" python3 tests/check.py`.

## Recursos

Las ilustraciones de portada y paisaje se crearon con generación de imágenes para Luma. Las figuras animadas se dibujan mediante Canvas y la banda sonora se sintetiza mediante Web Audio. La fuente Cinzel se distribuye con su [licencia OFL](assets/OFL.txt).

## English

**Luma · Isles of Dusk** is a complete three-chapter browser platformer about a small hero, a lost sister and a world where morning never comes. Nine JavaScript runes unlock skills, recover memories of Alba, Brizna and Nox, and lead into a three-phase lighthouse duel. Press **English** on the title screen or in Settings. You can change languages during your adventure without losing progress. Code identifiers remain the same in both languages.

Download the project, extract it, then open `index.html`. To create a standalone HTML file with all assets and the font license, run `python3 portable.py`. You can also serve the project locally with `python3 -m http.server 3000 --bind 127.0.0.1`.

Move with A and D or the arrow keys. Press Space to jump, hold X to fire, use Shift to dash after the third rune and C for **Brizna’s Pulse** after the fifth. Pulse consumes three charges earned from crystals and defeated shadows; it clears nearby foes and damages Nox. Touch controls appear as skills unlock. Press J for the journal and Esc to pause. You can change language without losing progress.

Each adventure has a reproducible six-digit **seed**. It varies crystals, patrol phases and Nox’s patterns while keeping the designed jumping routes. Continuing preserves the layout; **New adventure** creates another. The journal records unlocked skills, code examples and all nine recovered memories. **Exploration** avoids enemy and Nox damage; **Reduced motion** simplifies particles, transitions and camera shake. Chapters, runes, seed, charge and the last completed seal autosave in the browser.

The three chapters introduce variables, arithmetic, comparisons, loops, array indexing and function calls. Shadows include ground foes, moving moths and two-hit shells. Later chapters add moving platforms. In the lighthouse, jump low waves, avoid high waves without jumping and move away from rings marking falling comets. Each four-hit seal is a checkpoint: a defeat restarts only the current seal. Three seals with property access, logical AND and a return statement lead to a final choice and rendered epilogue. Each challenge checks a specific JavaScript pattern without evaluating arbitrary user input. Use Hint to see the accepted form.

Run `python3 tests/check.py` for the automated campaign, menus, controls, save, geometry and mechanics checks. Set `CHROMIUM` to use a local browser and `SEEDS="42,7331,65537"` to test additional seeds. The default run covers Spanish and English on desktop and mobile, all nine memories, the seals and final scenes, plus 18 isolated checks of seeds, platforms, enemies, Pulse, checkpoint saves and attack warnings.

To add a lesson, edit `lessons.js` and the matching English text in `language.js`. Run the Playwright checks above to verify the campaign in English and Spanish on desktop and mobile layouts.
