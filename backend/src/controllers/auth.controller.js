const userModel  = require('../models/user.model')
const bcrypt = require("bcrypt")
const jwt = require('jsonwebtoken')

async function registController(req, res) {
    try {
         const {username , password }   = req.body;
    const existingUser  = await userModel.findOne({username:username})
    if(existingUser){
       return res.status(409).json("You are already our buddy 😊")
    }
    const hashpw =await bcrypt.hash(password,11)
   const user = await userModel.create({
    username:username,
    password:hashpw
   })
    const token =jwt.sign({id:existingUser._id} , process.env.JWT_SECRET)
   console.log(token)
   res.cookie("token",token)
   res.status(201).json({message:"registered successfully",  user})
    } catch (error) {
        console.log(error)
    }
}

async function loginController(req, res ) {
    try {
    const {username , password }= req.body;
    const existingUser  = await userModel.findOne({username:username})
    if(!existingUser){
       return res.status(409).json("ooh dude ! pls register yourself 🙂")
    }
    const matchpw =bcrypt.compare(password, existingUser.password)
    if(!matchpw){
       return res.status(401).json("ooh dude ! Password yad karo jra  phirse")
    }
   const token =jwt.sign({id:existingUser._id} , process.env.JWT_SECRET)
   console.log(token)
   res.cookie("token",token)
   res.status(200).json({message:"to aa hi gye dost , svagtam!",  existingUser})
    } catch (error) {
        console.log(error)
    }
}

module.exports = {
    registController ,
    loginController
}