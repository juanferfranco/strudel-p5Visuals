# Experimento con Strudel y p5.js

En este repositorio encontrarás un experimento de integración entre Strudel, el entorno de live coding musical, y p5.js, la biblioteca de JavaScript para gráficos creativos. 
La idea es enviar mensajes OSC desde Strudel a través de un puente WebSocket (bridge.js) hacia una aplicación p5.js que reacciona visualmente a los eventos musicales.

Recuerda, una vez clones localmente el respositorio, debes seguir estos pasos para ponerlo en marcha:

1. Instala las dependecias del bridge:

``` bash
npm install
```

2. Ejecuta el bridge para que esté escuchando los mensajes de Strudel y pueda reenviarlos a p5.js:

``` bash
node bridge.js
```

3. Abre Strudel y en el REPL escribe el código para generar música. Por ejemplo:

```js
setcps(0.5)

const pat = s("[bd*2 sd hh oh]").bank("tr909")

$: stack(
  pat.gain('0.05'),
  pat.osc()
)
```

Este es un segundo ejemplo con un patrón más complejo:

```js
setcps(0.5)

let bassLine = note("<[c2 c3]*4 [bb1 bb2]*4 [f2 f3]*4 [eb2 eb3]*4>").sound("gm_synth_bass_1")
  .lpf(slider(1000, 0, 1000))

let leadLine = n(`<
[~ 0] 2 [0 2] [~ 2]
[~ 0] 1 [0 1] [~ 1]
[~ 0] 3 [0 3] [~ 3]
[~ 0] 2 [0 2] [~ 2]
>*4`).scale("C4:minor")
.sound("gm_synth_strings_1")

let drumLine = sound("bd*4, [~ <sd cp>]*2, [~ hh]*4")
.bank("tr909")

let hhLine = sound("hh*16").gain(sine)

$: stack(
  bassLine,
  bassLine.osc()
)

$: stack(
  leadLine,
  leadLine.osc()
)

$: stack(
  drumLine,
  drumLine.osc()
)

_$: stack(
  hhLine,
  hhLine.osc()
)
```

4. Lanza el live server en visual studio code para abrir el index.html y ver las visuales reaccionando a la música.



