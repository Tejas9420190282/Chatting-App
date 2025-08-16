
// messages_Table.js

const { mySqlPool } = require("../config/db");

const messages_Table = async () => {
    try {
        const newUser = await mySqlPool.query(`
        CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    message_text TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE
);
    `);

        console.log(`messages_Table is creatd....`);
    } catch (error) {
        console.log(`Error in messages_Table : ${error.message}`.bgRed);
    }
};

messages_Table();