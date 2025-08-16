// chatSocket.js   (Node)

module.exports = (io, socket) => {
    console.log(`New client connected.....`);

    // Join room

    socket.on("joinRoom", (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room : ${roomId}`);
        socket.emit("roomJoined", roomId); // notify the client
    });

    // send MSG
    socket.on("sendMessage", ({ roomId, sender, message }) => {
        console.log(`Message from ${sender} in ${roomId}: ${message}`);

        io.to(roomId).emit("receivedMessage", {
            sender,
            message,
            time: new Date(),
        });
    });

    socket.on("disconnect", () => {
        console.log(`❌ Client disconnected: ${socket.id}`);
    });
};

