
const express = require('express');
const { Login_Controller } = require('../controller/Login_Controller');

const Login_Router = express.Router();

Login_Router.post("/login", Login_Controller)


exports.Login_Router = Login_Router;