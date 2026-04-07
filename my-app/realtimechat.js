const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// index.html serve karega
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

io.on("connection", (socket) => {

    console.log("User connected");

    socket.on("chat", (msg) => {
        io.emit("message", msg);
    });

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});