const mongoose =require('mongoose')
const mylogSchema= new mongoose.Schema({
title:{
    type:String,
    required:true
},
company:{
    type:String,
    required:true
},
location:{
    type:String,
},
description:{
    type:String,
},
user_id:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
}
},{timestamps:true})
module.exports=mongoose.model('mylog', mylogSchema)