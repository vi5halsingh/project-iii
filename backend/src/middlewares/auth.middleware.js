const jwt= require('jsonwebtoken')
const userModel = require('../models/user.model')
async function authMiddleware(req, res, next){
     const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"dude ! pls login first"})
    }
try {
    
    const decode =  jwt.verify(token, process.env.JWT_SECRET)
    const user = await userModel.findOne({_id:decode.id})

    req.user = user
   next();
} catch (error) {
    return res.status(401).json({message:"Invalid token, pls login"})
  
}
}
module.exports = authMiddleware