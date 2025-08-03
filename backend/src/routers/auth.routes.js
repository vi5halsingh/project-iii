const express = require('express')
const userModel = require('../models/user.model')
const router = express.Router()
const { registController , loginController} = require('../controllers/auth.controller')
router.post('/register',registController)
router.post('/login', loginController)
module.exports = router