
// call_Logs_Table.js

const { mySqlPool } = require("../config/db");

const call_Logs_Table = async () => {
    try {
        const newUser = await mySqlPool.query(`
        CREATE TABLE call_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    caller_id INT NOT NULL,
    callee_id INT NOT NULL,
    call_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    call_end TIMESTAMP NULL,
    status ENUM('missed', 'completed', 'rejected') DEFAULT 'completed',
    FOREIGN KEY (caller_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (callee_id) REFERENCES users(id) ON DELETE CASCADE
);
    `);

        console.log(`call_Logs_Table is creatd....`);
    } catch (error) {
        
        console.log(`Error in call_Logs_Table : ${error.message}`.bgRed);
    }
};

call_Logs_Table();
