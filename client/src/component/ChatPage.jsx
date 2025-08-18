// ChatPage.jsx

import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:7878", { withCredentials: true }); // ✅ move outside component

const ChatPage = () => {
    const [selectedFriend, setSelectedFriend] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [names, setNames] = useState([]);

    const roomId = sessionStorage.getItem("roomId");
    console.log(`roomId : ${roomId}`);

    useEffect(() => {
        // ✅ Fetch friend list
        const showFriends = async () => {
            try {
                const response = await axios.get("http://localhost:7878/friends", {
                    params: { roomId },
                });

                if (response.data.names?.length) {
                    setNames(response.data.names);
                }
            } catch (error) {
                console.log(`Error in showFriends: ${error.message}`);
            }
        };

        showFriends();

        // ✅ Listen for messages
        socket.on("receivedMessage", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        // ✅ Listen for room join confirmation
        socket.on("roomJoined", (friendshipRoom) => {
            alert(`✅ You have joined room: ${friendshipRoom}`);
        });

        return () => {
            socket.off("receivedMessage");
            socket.off("roomJoined");
        };
    }, []);

    // ✅ When clicking a friend -> join their room
    const handleSelectFriend = (friend) => {
        setSelectedFriend(friend);
        setMessages([]); // reset old chat

        const friendshipRoom = [roomId, friend.room_id].sort().join("_");

        // ✅ tell server we want to join
        socket.emit("joinRoom", { friendshipRoom, myRoomId: roomId });
    };

    // ✅ Send a message
    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedFriend) return;

        const friendshipRoom = [roomId, selectedFriend.room_id].sort().join("_");

        const msgData = {
            friendshipRoom,
            sender: roomId,
            message: newMessage,
        };

        socket.emit("sendMessage", msgData);

        setMessages((prev) => [
            ...prev,
            {
                sender: "You",
                text: newMessage,
                time: new Date().toLocaleTimeString(),
            },
        ]);
        setNewMessage("");
    };

    return (
        <>
            <Navbar />
            <div className="h-screen flex">
                {/* Friend List */}
                <div className="w-1/3 border-r border-gray-300 bg-gray-100 p-4">
                    <h2 className="text-lg font-bold mb-4">Friends</h2>
                    <ul>
                        {names.map((friend) => (
                            <li
                                key={friend.room_id}
                                onClick={() => handleSelectFriend(friend)}
                                className={`p-3 mb-2 cursor-pointer rounded-lg ${
                                    selectedFriend?.room_id === friend.room_id
                                        ? "bg-blue-500 text-white"
                                        : "bg-white hover:bg-gray-200"
                                }`}
                            >
                                {friend.name}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Chat Section */}
                <div className="w-2/3 flex flex-col h-[calc(100vh-64px)]">
                    {selectedFriend ? (
                        <>
                            <div className="p-4 border-b border-gray-300 bg-gray-50">
                                <h2 className="text-lg font-semibold">
                                    {selectedFriend.name}
                                    <span className="text-sm text-gray-500 ml-2">
                                        (roomId: {selectedFriend.room_id})
                                    </span>
                                </h2>
                            </div>

                            {/* Messages */}
                            <div className="flex-1 p-4 overflow-y-auto bg-white">
                                {messages.length > 0 ? (
                                    messages.map((msg, idx) => (
                                        <div key={idx} className="mb-2">
                                            <span className="font-bold">{msg.sender}: </span>
                                            <span>{msg.text}</span>
                                            <span className="text-xs text-gray-500 ml-2">
                                                {msg.time}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500">No messages yet. Start chatting!</p>
                                )}
                            </div>

                            {/* Input */}
                            <div className="p-4 border-t border-gray-300 flex">
                                <input
                                    type="text"
                                    placeholder="Type your message..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 mr-2"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                                >
                                    Send
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-500">
                            Select a friend to start chatting
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ChatPage;



/* 

import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import axios from "axios";
import { io } from "socket.io-client";

const ChatPage = () => {
    const [selectedFriend, setSelectedFriend] = useState(null);
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");

    const [names, setNames] = useState([]);

    const roomId = sessionStorage.getItem("roomId");

    console.log(`roomId : ${roomId}`);

    const socket = io("http://localhost:7878", { withCredentials: true });

    useEffect(() => {
        const showFriends = async () => {
            try {
                const responce = await axios.get(
                    `http://localhost:7878/friends`,
                    {
                        params: { roomId },
                    }
                );

                if (responce.data.names) {
                    if (responce.data.names.length >= 1) {
                        setNames(responce.data.names);
                    }
                }
            } catch (error) {
                console.log(`Error in showFriends : ${error.messages}`);
            }
        };

        showFriends();

        // ✅ Listen for messages
        socket.on("receivedMessage", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        // ✅ Listen for room join confirmation
        socket.on("roomJoined", (friendshipRoom) => {
            alert(`✅ You have joined room: ${friendshipRoom}`);
        });

        return () => {
            socket.off("receivedMessage");
            socket.off("roomJoined");
        };

    }, []);

    // ✅ When clicking a friend -> join their room
    const handleSelectFriend = (friend) => {
        setSelectedFriend(friend);
        setMessages([]); // reset old chat

        const friendshipRoom = [roomId, friend.room_id].sort().join("_");

        socket.emit("joinRoom", { friendshipRoom, myRoomId: roomId });
    };


    // Handle sending message
    const handleSendMessage = () => {
        if (!newMessage.trim() || !selectedFriend) return;

         const friendshipRoom = [roomId, selectedFriend.room_id].sort().join("_");

        const msgData = {
            friendshipRoom,
            sender: roomId, // or username if you have it
            message: newMessage,
        };

        // ✅ Send to server
        socket.emit("sendMessage", msgData);

        setMessages([
            ...messages,
            {
                sender: "You",
                text: newMessage,
                time: new Date().toLocaleTimeString(),
            },
        ]);
        setNewMessage("");
    };

    
    

    return (
        <>
            <Navbar />
            <div className="h-screen flex">
                {/* Friend List (30%) 
                <div className="w-1/3 border-r border-gray-300 bg-gray-100 p-4">
                    <h2 className="text-lg font-bold mb-4">Friends</h2>
                    <ul>
                        {names.map((friend) => (
                            <li
                                key={friend.room_id}
                                onClick={() => handleSelectFriend(friend)}
                                className={`p-3 mb-2 cursor-pointer rounded-lg ${
                                    selectedFriend?.room_id === friend.room_id
                                        ? "bg-blue-500 text-white"
                                        : "bg-white hover:bg-gray-200"
                                }`}
                            >
                                {friend.name}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Chat Section (70%) 
                <div className="w-2/3 flex flex-col  h-[calc(100vh-64px)]">
                    {selectedFriend ? (
                        <>
                            {/* Chat Header
                            <div className="p-4 border-b border-gray-300 bg-gray-50">
                                <h2 className="text-lg font-semibold">
                                     {selectedFriend.name}
                                    <span className="text-sm text-gray-500 ml-2">
                                        (roomId: {selectedFriend.room_id})
                                    </span>
                                </h2>
                            </div>

                            {/* Messages 
                            <div className="flex-1 p-4 overflow-y-auto bg-white">
                                {messages.length > 0 ? (
                                    messages.map((msg, idx) => (
                                        <div key={idx} className="mb-2">
                                            <span className="font-bold">
                                                {msg.sender}:{" "}
                                            </span>
                                            <span>{msg.text}</span>
                                            <span className="text-xs text-gray-500 ml-2">
                                                {msg.time}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-gray-500">
                                        No messages yet. Start chatting!
                                    </p>
                                )}
                            </div>

                            {/* Input Box 
                            <div className="p-4 border-t border-gray-300 flex">
                                <input
                                    type="text"
                                    placeholder="Type your message..."
                                    value={newMessage}
                                    onChange={(e) =>
                                        setNewMessage(e.target.value)
                                    }
                                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 mr-2"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                                >
                                    Send
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-500">
                            Select a friend to start chatting
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ChatPage;
 

 */