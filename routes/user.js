const express =require('express')
const router=express.Router()
const {loginUser,signupUser}=require('../Controller/userControlles')

router.post('/login',loginUser)
router.post('/signup',signupUser)

module.exports=router
