const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const PORT = process.env.PORT || 3000;
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

let onlineUsers = {}; // تخزين المستخدمين {socket.id: {name, phone}}

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // استقبال بيانات تسجيل الدخول
  socket.on("login", (user) => {
    onlineUsers[socket.id] = user;
    io.emit("update users", Object.values(onlineUsers));
    console.log("Online users:", onlineUsers);
  });

  // استقبال رسالة
  socket.on("chat message", (msg) => {
    const user = onlineUsers[socket.id];
    if (user) {
      io.emit("chat message", { name: user.name, msg });
    }
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    delete onlineUsers[socket.id];
    io.emit("update users", Object.values(onlineUsers));
  });
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
