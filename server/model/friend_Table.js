// friend_Table.js

const { mySqlPool } = require("../config/db");

const friend_Table = async () => {
    try {
        const newFriend = await mySqlPool.query(`
            CREATE TABLE IF NOT EXISTS friends (
                id INT AUTO_INCREMENT PRIMARY KEY,
                own_room_id VARCHAR(255) NOT NULL,
                friend_room_id VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                -- Prevent duplicate friendships (A-B and A-B again)
                CONSTRAINT uq_friendship UNIQUE (own_room_id, friend_room_id),
                -- Optional: also prevent reversed duplicates (A-B and B-A)
                CONSTRAINT chk_no_self CHECK (own_room_id <> friend_room_id)
            );
        `);

        console.log("✅ friends table is created...");
    } catch (error) {
        console.log(`❌ Error in friend_Table : ${error.message}`.bgRed);
    }
};

friend_Table();






