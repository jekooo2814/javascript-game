# Luma · Islas del Ocaso

**[Jugar en el navegador / Play in your browser](https://jekooo2814.github.io/luma-islas-del-ocaso/)**

[English](#english) · [Descargar el proyecto / Download ZIP](https://github.com/jekooo2814/luma-islas-del-ocaso/archive/refs/heads/main.zip)

Cambia entre español e inglés en la portada o en Ajustes. Para crear una versión de un solo archivo con todos los recursos, ejecuta `python3 portable.py`.

![Luma y Brizna ante el faro](assets/cover.png)

Luma busca a su hermana Alba en un reino donde nunca amanece. Corre entre islas suspendidas, derrota sombras y repara las runas de JavaScript que controlan los puentes y el faro.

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
| Pausa | Esc o P | Ⅱ |
| Diario | J | Pausa → Diario |

Cada tres cristales recuperas un corazón. También puedes activar **Exploración** en Ajustes para evitar el daño de los enemigos. El juego guarda automáticamente los capítulos, las runas, las preferencias y el último punto de control en la clave localStorage `lumaJourney`. Otro navegador o dirección web tendrá su propia partida. Si el almacenamiento está bloqueado, podrás jugar durante la sesión actual.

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

Puedes indicar la ruta a tu Chromium local en la variable de entorno `CHROMIUM`. La prueba inicia un servidor temporal en la máquina local. Recorre los tres capítulos y el combate final con las físicas del juego, comprueba los nueve retos y prueba los controles, el guardado y la interfaz táctil en Chromium.

## Recursos

Las ilustraciones de portada y paisaje se crearon con generación de imágenes para Luma. Las figuras animadas se dibujan mediante Canvas y la banda sonora se sintetiza mediante Web Audio. La fuente Cinzel se distribuye con su [licencia OFL](assets/OFL.txt).

## English

**Luma · Isles of Dusk** is a browser platformer about a small hero, a lost sister and a world where morning never comes. Press **English** on the title screen or in Settings. You can change languages during your adventure without losing progress. Code identifiers remain the same in both languages.

Download the project, extract it, then open `index.html`. To create a standalone HTML file with all assets and the font license, run `python3 portable.py`. You can also serve the project locally with `python3 -m http.server 3000 --bind 127.0.0.1`.

Move with A and D or the arrow keys. Press Space to jump, hold X to fire, and use Shift to dash once unlocked. Press J for the journal and Esc to pause. Touch controls are included. Enable Exploration in Settings to avoid enemy damage. Checkpoints, learned skills and settings are stored in the current browser.

The three chapters introduce variables, arithmetic, comparisons, loops, array indexing and function calls. Defeat Nox by breaking three seals with property access, logical AND and a return statement. Each challenge checks a specific JavaScript pattern without evaluating arbitrary user input. Use Hint to see the accepted form.

To add a lesson, edit `lessons.js` and the matching English text in `language.js`. Run the Playwright checks above to verify the campaign in English and Spanish on desktop and mobile layouts.
