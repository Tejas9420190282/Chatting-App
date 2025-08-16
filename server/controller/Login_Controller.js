
// Login_Controller.js

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { mySqlPool } = require("../config/db");

const Login_Controller = async (req, res) => {
    const SECRET_KEY = "secret-key";

    try {
        const { email, password } = req.body;

        // 1. Check if email and password are provided
        if (!email || !password) {
            console.log("Email and password are required".bgRed);

            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        // 2. Check if user exists
        const [userRows] = await mySqlPool.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (userRows.length === 0) {
            console.log(`User not found..`.bgRed);

            return res.status(404).json({
                success : false,
                message: "User not found",
            });
        }

        const user = userRows[0];

        // 3. Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        // 4. Generate JWT token
        const token = jwt.sign({ id: user.id }, SECRET_KEY, {
            expiresIn: "1h",
        });

        console.log(`Login successfull...`.bgYellow);

        // 5. Send success response
        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
            roomId: user.room_id,
            redirect: "/home",
        });

    } catch (error) {
        console.error(`Error in Login_Controller: ${error.message}`);

        res.status(500).json({
            Errorr: `Error in Login_Controller: ${error.message}`,
        });
    }
};

exports.Login_Controller = Login_Controller;

