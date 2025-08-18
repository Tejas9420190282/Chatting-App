
// Show_Friends_Name_Router.js

const express = require('express');
const { Show_Friends_Name_Controller } = require('../controller/Show_Friends_Name_Controller');

const Show_Friends_Name_Router = express.Router();

Show_Friends_Name_Router.get("/friends", Show_Friends_Name_Controller);

exports.Show_Friends_Name_Router = Show_Friends_Name_Router;




