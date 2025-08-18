
// users_Table.js

const colors = require("colors");
const { mySqlPool } = require("../config/db");

const users_Table = async () => {
    try {
        const newUser = await mySqlPool.query(`
        CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    room_id VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
    `);

        console.log(`users_Table is creatd....`);
    } catch (error) {
        console.log(`Error in Error : ${error.message}`.bgRed);
    }
};

users_Table();



