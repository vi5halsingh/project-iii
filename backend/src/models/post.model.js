const mongoose = require('mongoose')

const postSchema = new mongoose.Schema({
    image:String,
    caption:{
        type:String
    },
    userId:{
     type:mongoose.Schema.Types.ObjectId,
     ref:"users"
    }
},{timestamps:true})

const postModel = mongoose.model("posts",postSchema)
module.exports = postModel