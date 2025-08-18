
// Show_Friends_Name_Controller.js

const { mySqlPool } = require("../config/db");

const Show_Friends_Name_Controller = async (req, res) => {
    try {

        const { roomId } = req.query;

        const [friend_Row] = await mySqlPool.query( `SELECT 
                CASE 
                    WHEN own_room_id = ? THEN friend_room_id
                    ELSE own_room_id
                END AS other_room_id
            FROM friends
            WHERE own_room_id = ? OR friend_room_id = ?;
            `,
            [roomId, roomId, roomId]
        );
        

        if (friend_Row.length === 0) {
            return res.status(200).json({
                success : true,
                message : "No friends found",
                names : []
            })
        }

        const friendIds = friend_Row.map((val) => val.other_room_id);

        console.log(`friendIds : `, friendIds);
        

        
        const [names] = await mySqlPool.query(
            `SELECT name, room_id FROM users WHERE room_id IN (?)`,
            [friendIds]
        );

        console.log(`names : ${names}`);
        

/* 
        const [names] = await mySqlPool.query(`SELECT name FROM users WHERE room_id IN (?)`, [friendIds]);
 */
        res.status(200).json({
            success : true,
            message : "successfully calculate name of friends",
            names : names
        })
        
    } catch (error) {
        
        console.log(`Errorr in Show_Friends_Name_Controller : ${error.message}`.bgRed);
        
        res.status(500).json({
            success : false,
            message : `Errorr in Show_Friends_Name_Controller : ${error.message}`
        })
    }
}

exports.Show_Friends_Name_Controller = Show_Friends_Name_Controller;






/*  

    use livechat;

    show tables;

    SELECT CASE WHEN own_room_id = 'fe6a6fa3-1c54-4229-87b1-2ade41bbe98f' THEN friend_room_id ELSE own_room_id END AS other_room_id FROM livechat.friends WHERE own_room_id = 'fe6a6fa3-1c54-4229-87b1-2ade41bbe98f' OR friend_room_id = 'fe6a6fa3-1c54-4229-87b1-2ade41bbe98f';

    select name from users where room_id='e4683060-ee20-46c4-a83d-f8df5b6ead46' OR room_id='d7a91170-b285-4a22-a4bd-a1e8cf288348';


*/