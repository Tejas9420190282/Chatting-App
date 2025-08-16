// main.js (Node)

const express = require("express");
const colors = require("colors");
const cors = require("cors");
const { mySqlPool } = require("./config/db");
const { Login_Router } = require("./router/Login_Router");
const { register_User_Router } = require("./router/Register_Router");
const chatSocket = require("./sockets/chatSocket");
const http = require("http");
const socketIo = require("socket.io");

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(Login_Router);

app.use(register_User_Router);

// Create HTTP server & attach Socket.IO
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    },
});

io.on("connection", (socket) => chatSocket(io, socket));

const PORT = 7878;

mySqlPool
    .query("SELECT 1")
    .then(() => {
        console.log("Database connected Successfully".bgGreen);

        server.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`.bgGreen);
        });
    })
    .catch((err) => {
        console.log(`Error in Server : ${err.message}`.bgRed);
    });



