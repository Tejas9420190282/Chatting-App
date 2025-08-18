// TestChat.jsx

import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import Navbar from "./Navbar";

const socket = io("http://localhost:7878", {
    withCredentials: true,
});

export default function TestChat() {
    const [roomId, setRoomId] = useState("");
    const [connectedRoom, setConnectedRoom] = useState("");

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const myRoomId = sessionStorage.getItem("roomId");

    const name = sessionStorage.getItem("userName");

    const [username, setUsername] = useState(name);

    useEffect(() => {
        socket.on("connect", () => {
            console.log("✅ Connected to backend");

            // Auto-join my own room
            if (myRoomId) {
                socket.emit("joinRoom", myRoomId);
                setConnectedRoom(myRoomId);
                console.log(`🛠 Auto-joined my own room: ${myRoomId}`);
            }
        });

        socket.on("receivedMessage", (data) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.off("connect");
            socket.off("receivedMessage");
        };
    }, [myRoomId]);

    const joinFriendRoom = () => {
        if (roomId.trim()) {
            socket.emit("joinRoom", roomId, myRoomId);
            setConnectedRoom(roomId);
            console.log(`📌 Joined friend's room: ${roomId}`);
        }
    };

    const sendMessage = () => {
        if (message.trim() && connectedRoom) {
            socket.emit("sendMessage", {
                myRoomId: myRoomId,
                roomId: connectedRoom,
                sender: username,
                message,
                time: new Date(),
            });
            setMessage("");
        }
    };

    return (
        <>
            <Navbar />
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
                <div className="flex flex-col items-center mb-6">
                    <h1 className="text-2xl font-bold mb-2">Test Chat Room</h1>
                    <p>
                        My Room ID:{" "}
                        <span className="font-mono">{myRoomId}</span>
                    </p>
                    <p className="text-sm text-gray-400">
                        Connected Room: {connectedRoom || "Not connected yet"}
                    </p>
                </div>

                <div className="w-full max-w-md p-4 bg-gray-800 rounded-lg shadow-lg">
                    <div className="mb-4">
                        <label className="block text-sm">
                            Friend's Room ID:
                        </label>
                        <input
                            value={roomId}
                            onChange={(e) => setRoomId(e.target.value)}
                            className="w-full p-2 mt-1 text-black bg-white rounded"
                            placeholder="Enter friend's room ID"
                        />
                        <button
                            onClick={joinFriendRoom}
                            className="w-full mt-2 px-4 py-2 bg-green-500 hover:bg-green-600 rounded"
                        >
                            Join Friend's Room
                        </button>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm">Username:</label>
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full p-2 mt-1 text-black rounded bg-white"
                        />
                    </div>

                    <div className="h-64 overflow-y-auto mb-4 p-2 bg-gray-700 rounded">
                        {messages.map((msg, i) => (
                            <div key={i} className="mb-2">
                                <span className="font-bold text-left">
                                    {msg.sender}:{" "}
                                </span>
                                <span className="">{msg.message}</span>
                                <span className="text-xs text-gray-400 ml-2">
                                    {new Date(msg.time).toLocaleTimeString()}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="flex">
                        <input
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-grow p-2 text-white  rounded-l"
                        />

                        <button
                            onClick={sendMessage}
                            className="px-4 bg-blue-500 hover:bg-blue-600 rounded-r"
                            disabled={!connectedRoom}
                        >
                            Send
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
