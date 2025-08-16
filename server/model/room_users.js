// room_users.js
const { mySqlPool } = require("../config/db");

const room_users = async () => {
    try {
        const [result] = await mySqlPool.query(`
             CREATE TABLE room_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    room_id VARCHAR(50) NOT NULL,
    user_id INT NOT NULL,
    joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
`);

        console.log(`room_users table created...`);
    } catch (error) {
        console.log(`Error in room_users: ${error.message}`);
    }
};

room_users();
