// register_User_Controller.js

const bcrypt = require("bcrypt");
const { v4: uuidv4 } = require("uuid"); // For generating unique room IDs
const { mySqlPool } = require("../config/db");

const register_User_Controller = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // 1. Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({ 
                success : false,
                message: "All fields are required" 
            });
        }

        // 2. Check if email already exists
        const [existingUser] = await mySqlPool.query(
            "SELECT id FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {
            return res.status(400).json({ 
                success : false,
                message: "Email already registered" 
            });
        }

        // 3. Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // 4. Generate unique room ID
        const roomId = uuidv4(); // Example: "8f14e45f-ea42-4b7e-8a11-3f9dbe21d9c3"

        // 5. Insert new user into database
        const [result] = await mySqlPool.query(
            `INSERT INTO users (name, email, password, room_id) VALUES (?, ?, ?, ?)`,
            [name, email, hashedPassword, roomId]
        );

        console.log(`User Register successfull...`.bgYellow);
        

        // 6. Return success response
        res.status(201).json({
            success : true,
            message: "User registered successfully",
            user: {
                id: result.insertId,
                name,
                email,
                room_id: roomId,
            },
        });
    } catch (error) {
        console.log(
            `Error in register_User_Controller : ${error.message}`.bgRed
        );
    }
};

exports.register_User_Controller = register_User_Controller;
