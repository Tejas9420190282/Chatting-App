
// friend_Table.js

const { mySqlPool } = require("../config/db");

const friend_Table = async () => {
    try {
        const newUser = await mySqlPool.query(`
        CREATE TABLE friends (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    friend_id INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (friend_id) REFERENCES users(id) ON DELETE CASCADE
);
    `);

        console.log(`friend_Table is creatd....`);
    } catch (error) {
        console.log(`Error in friend_Table : ${error.message}`.bgRed);
    }
};

friend_Table();
