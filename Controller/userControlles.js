const userModelController = require('../models/userModel');
const mongoose=require('mongoose');
const validator=require('validator');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const createtoken =(_id)=>{
return jwt.sign({_id},process.env.JWT_SECRET,{expiresIn:'3d'})
}

const loginUser= async(req,res)=>{
    const{email,password}=req.body
    try {
        if(!email || !password){
            throw Error('All fields must be filled')
        }
        const user=await userModelController.findOne({email})
        if(!user){
            throw Error('Incorrect email')
        }
        const match= await bcrypt.compare(password,user.password)
        if(!match){
            throw Error('Incorrect password')
        }
        const token=createtoken(user._id)
        res.status(200).json({email,token})
    } catch (error) {
res.status(400).json({ error: error.message });
    }
}

const signupUser =async(req,res)=>{
    const {email,password}=req.body
    try{
       if(!email || !password){
        throw Error('All fields must be filled')
       }
       if(!validator.isEmail(email)){
        throw Error('Email is not valid')
       }
       if(!validator.isStrongPassword(password)){
        throw Error('Password not strong enough')
       }
       const exist= await  userModelController.findOne({email})
       if(exist){
        throw Error('Email already in use')
       }

       const salt=await bcrypt.genSalt(10)
       const hash= await bcrypt.hash(password,salt)
       const user=await userModelController.create({email,password:hash})
       const token =createtoken(user._id)
       res.status(200).json({email,token})
    }catch(error){
         console.log(error);
         res.status(400).json({error:error.message} )
    }
}
module.exports={signupUser,loginUser}