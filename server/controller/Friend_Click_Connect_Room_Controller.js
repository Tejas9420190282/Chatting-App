
// Friend_Click_Connect_Room_Controller.js

const Friend_Click_Connect_Room_Controller = async (req, res) => {
    try {

        
    } catch (error) {
        
        console.log(`Error in Friend_Click_Connect_Room_Controller : ${error.message}`.bgRed);
        
        res.status(500).json({
            success : false,
            message : `Error in Friend_Click_Connect_Room_Controller : ${error.message}`
        })
    }
}

exports.Friend_Click_Connect_Room_Controller = Friend_Click_Connect_Room_Controller;