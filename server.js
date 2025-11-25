const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const PORT = process.env.PORT || 3000;

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
    console.log("User connected");
    
    // استقبال رسالة من أي مستخدم
    socket.on("chat message", (msg) => {
        // يبعتها لكل الناس اللي متصلين
        io.emit("chat message", msg);
    });
    
    socket.on("disconnect", () => {
        console.log("User disconnected");
    });
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
