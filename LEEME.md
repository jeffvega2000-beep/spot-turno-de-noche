# Spot: Turno de noche

Juego para Game Off 2026 (tema SHIFT). Se abre con `index.html`. Cierra el 1/12/2026 a las 4:37 pm de Lima.

## Cómo poner tu arte
1. Abre un PSD de `plantillas`. Tiene tres capas: `GUIA`, `CENTRO DE GIRO` y **`PINTA AQUI`**.
2. Pinta en `PINTA AQUI`, con fondo transparente. **No cambies el tamaño del lienzo.**
3. Oculta `GUIA` y `CENTRO DE GIRO` y exporta un PNG con el **mismo nombre** en la carpeta `arte` (ejemplo: `arte/spot_cuerpo.png`).
4. Avísale a Claude o corre `node actualizar.cjs`. Lo que aún no pintes sigue con el dibujo provisional.

- La **cruz rosada** es el punto donde gira la pieza. Haz que se metan debajo de la pieza vecina, para que no se vea la unión.
- La **línea celeste** (enemigos y animales) es el piso.
- Todo mira a la **derecha**.
- Puedes cambiar la forma por completo; la guía solo marca tamaño y lugar. `TODAS LAS PIEZAS.png` las muestra juntas.

## Prioridad
| | Carpeta | Piezas |
|---|---|---|
| 1 | `1 SPOT` | Primero 8: cabeza_normal, cuerpo, oreja_parada, oreja_caida, pata_adelante, pata_atras, cola, lengua. Después las caras furia, ladra, golpe y cerrados (si faltan, se usa la normal) |
| 2 | `2 REINA` | cuerpo, capa, boca_arriba y boca_abajo (las dos bocas van juntas) |
| 3 | `5 FONDOS` | `fondo_titulo` (el título) |
| 4 | `3 ENEMIGOS` | p pantufla, r aspiradora robot, m media, a rocoto, o olla, h huevo, c reloj bomba |
| 5 | `4 ANIMALES` | terry, pudin, y los demás |
| 6 | `5 FONDOS` | cuarto, cocina, reina (2400 × 1400; se repiten en espejo, así que los bordes deben ser sencillos) |

## Sonidos (carpeta `audio`, WAV o MP3)
`guau` (ladrido corto), `guauu` (ladrido fuerte), `auch` (quejido), `musica` (tu música; se repite sola y acelera al escapar).

## Archivos
`juego.js` reglas · `niveles.js` niveles, historia, idioma y Reina · `intro.js` intro · `personajes.js` y `arte.js` dibujo · `sprites.js` tu arte · `sonido.js` sonido · `pruebas` robots y generador de plantillas.

Código, dibujos provisionales y sonidos provisionales: Claude, dirigido por Jey Jey. En itch.io se declara lo que quede hecho con IA.

## 30/11/2026: pulido para enviar
Jefferson pidió «hazlo todo, mejóralo todo». No hubo arte ni sonidos suyos, así que el dibujo y el sonido hechos con código son los finales.
- **La Reina, más justa:**
  - aguanta 10 golpes, no 12, y se enfurece en la mitad;
  - tocarla mientras descansa ya no hace daño: solo te empuja;
  - la carga avisa más tiempo, va un poco más lenta y se puede saltar;
  - el salto apunta con menos precisión y las ondas van más lentas;
  - después de un golpe, Spot es invencible más tiempo;
  - antes de cargar o saltar sale un aviso («!» o «↑») encima de ella;
  - la cámara encuadra a Spot y a la Reina juntos (antes ella quedaba fuera de pantalla al preparar la carga).
  - Con el robot «persona nueva» gana 6 de 6, con 3 o 4 corazones de 8.
- **Animación:**
  - un telón en diagonal entre pantallas (y un fundido blanco al ganar);
  - Spot parpadea cuando está quieto;
  - Terry y Pudín saltan dentro de la jaula pidiendo ayuda cuando Spot se acerca.
- **Sonido:** un colchón de acordes suave en la música, un jingle al empezar cada parte y un «whoosh» en el telón.
- **Movimiento reducido:** si el sistema lo pide, casi no hay sacudidas y el telón es un fundido.
- **Inglés:** se tradujeron los avisos del turbo, «¡MIS HÉROES!» y otros, y las onomatopeyas pierden el «¡».
- **Pruebas** (`pruebas/`; se corren en Chrome sin ventana: ver abajo):
  - `robot-todo.js` juega el juego entero en los dos idiomas;
  - `robot-reina2.js` pelea con la Reina como un experto o una persona nueva (`window.TORPE`);
  - `sonidos.js` arma todos los sonidos y la música.
- **Para publicar:** `PUBLICAR-GAMEOFF.md` y `spot-turno-de-noche-web.zip`.

Correr una prueba: arma un HTML que defina `const T = 48, AN = 152, AL = 16, VW = 960, VH = 540;`, cargue `lista, sprites, sonido, arte, personajes, niveles, intro, juego` y después la prueba. Ábrelo con `chrome --headless=new --allow-file-access-from-files --dump-dom`. El resultado sale entre `@@`.
