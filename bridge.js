const WebSocket = require('ws');
const osc = require('node-osc');

// 1. CONFIGURACIÓN
const STRUDEL_PORT = 8080;   // Donde Strudel envía los datos
const P5JS_PORT = 8081;      // Donde p5.js escuchará

// 2. SERVIDOR WEBSOCKET PARA STRUDEL (Puerto 8080)
const wssStrudel = new WebSocket.Server({ port: STRUDEL_PORT });

// 3. SERVIDOR WEBSOCKET PARA P5.JS (Puerto 8081)
const wssP5 = new WebSocket.Server({ port: P5JS_PORT });

console.log(`Escuchando a Strudel en ws://localhost:${STRUDEL_PORT}`);
console.log(`Transmitiendo a p5.js en ws://localhost:${P5JS_PORT}`);

wssStrudel.on('connection', (ws) => {
    console.log('Strudel conectado al Bridge');

    ws.on('message', (message) => {
        try {
            const msg = JSON.parse(message);
            // REENVIAR A P5.JS (WebSocket)
            const payload = JSON.stringify(msg);
            
            console.log('Reenviando mensaje a p5.js:', msg);
            wssP5.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.send(payload);
                }
            });

        } catch (e) {
            console.error('Error procesando mensaje de Strudel:', e);
        }
    });
});

wssP5.on('connection', (ws) => {
    console.log('p5.js se ha conectado al Bridge');
});