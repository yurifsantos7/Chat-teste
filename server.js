const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

// Servir os ficheiros estáticos (HTML e CSS) da pasta atual
app.use(express.static(__dirname));

io.on('connection', (socket) => {
    console.log('Um utilizador conectou-se.');

    // Ouve quando um utilizador envia uma mensagem
    socket.on('chat message', (data) => {
        // Envia a mensagem para todos os clientes conectados (incluindo o próprio)
        io.emit('chat message', data);
    });

    socket.on('disconnect', () => {
        console.log('Um utilizador desconectou-se.');
    });
});

const PORT = 3000;
http.listen(PORT, () => {
    console.log(`Servidor a correr em http://localhost:${PORT}`);
});

