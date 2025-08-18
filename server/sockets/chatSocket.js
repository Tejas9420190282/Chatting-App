
// chatSocket.js   (Node)
/* 
const { mySqlPool } = require("../config/db");

module.exports = (io, socket) => {
    console.log(`New client connected.....`);

    // Join room
    socket.on("joinRoom", async (roomId, myRoomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room : ${roomId}`);
        socket.emit("roomJoined", roomId); // notify the client

        // ✅ Save friendship in DB when joining
        if (myRoomId && roomId && myRoomId !== roomId) {
            try {
                await mySqlPool.query(
                    `INSERT INTO friends (own_room_id, friend_room_id)
   SELECT ?, ?
   WHERE NOT EXISTS (
       SELECT 1 FROM friends 
       WHERE (own_room_id = ? AND friend_room_id = ?)
          OR (own_room_id = ? AND friend_room_id = ?)
   )`,
                    [myRoomId, roomId, myRoomId, roomId, roomId, myRoomId]
                );

                console.log(
                    `✅ Friend relation saved on join: ${myRoomId} ↔ ${roomId}`
                );
            } catch (error) {
                console.error(
                    `❌ Error inserting into friends table on join: ${error.message}`
                );
            }
        }
    });

    // Send message
    socket.on("sendMessage", async ({ myRoomId, roomId, sender, message }) => {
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

    socket.on("joinRoom", async (friendshipRoom) => {
        socket.join(friendshipRoom);
        console.log(
            `User ${socket.id} joined friendship room: ${friendshipRoom}`
        );
        socket.emit("roomJoined", friendshipRoom);
    });

    // Send message
    socket.on("sendMessage", async ({ friendshipRoom, sender, message }) => {
        console.log(`Message from ${sender} in ${friendshipRoom}: ${message}`);

        io.to(friendshipRoom).emit("receivedMessage", {
            sender,
            text: message,
            time: new Date().toLocaleTimeString(),
        });
    });
};
 */ 

// chatSocket.js
const { mySqlPool } = require("../config/db");

module.exports = (io, socket) => {
    console.log(`✅ New client connected: ${socket.id}`);

    // ✅ Join friendship room
    socket.on("joinRoom", async ({ friendshipRoom, myRoomId }) => {
        socket.join(friendshipRoom);
        console.log(`User ${socket.id} joined room: ${friendshipRoom}`);
        socket.emit("roomJoined", friendshipRoom);

        // Save friendship in DB
        try {
            const [id1, id2] = friendshipRoom.split("_");
            await mySqlPool.query(
                `INSERT INTO friends (own_room_id, friend_room_id)
                 SELECT ?, ?
                 WHERE NOT EXISTS (
                     SELECT 1 FROM friends 
                     WHERE (own_room_id = ? AND friend_room_id = ?)
                        OR (own_room_id = ? AND friend_room_id = ?)
                 )`,
                [id1, id2, id1, id2, id2, id1]
            );
            console.log(`✅ Friendship saved: ${id1} ↔ ${id2}`);
        } catch (error) {
            console.error(`❌ DB error in joinRoom: ${error.message}`);
        }
    });

    // ✅ Handle sending messages
    socket.on("sendMessage", async ({ friendshipRoom, sender, message }) => {
        console.log(`Message from ${sender} in ${friendshipRoom}: ${message}`);

        io.to(friendshipRoom).emit("receivedMessage", {
            sender,
            text: message,
            time: new Date().toLocaleTimeString(),
        });
    });

    // Disconnect
    socket.on("disconnect", () => {
        console.log(`❌ Client disconnected: ${socket.id}`);
    });
};
