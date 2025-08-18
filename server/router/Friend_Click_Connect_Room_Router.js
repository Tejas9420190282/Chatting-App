
// Friend_Click_Connect_Room_Router.js
const express = require('express');
const { Friend_Click_Connect_Room_Controller } = require('../controller/Friend_Click_Connect_Room_Controller');

const Friend_Click_Connect_Room_Router = express.Router();

Friend_Click_Connect_Room_Router.post("/click-to-connect-room", Friend_Click_Connect_Room_Controller);

exports.Friend_Click_Connect_Room_Router = Friend_Click_Connect_Room_Router


