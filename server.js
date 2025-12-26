
const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http, { cors: { origin: "*" } });

app.get("/", (req,res)=>res.send("Backend transporte activo"));

io.on("connection", socket => {
  console.log("Usuario conectado");
});

const PORT = process.env.PORT || 3000;
http.listen(PORT, () => console.log("Servidor en puerto", PORT));
