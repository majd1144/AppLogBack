const express =require('express')
const mongoose= require('mongoose')
const cors=require('cors')
require('dotenv').config()

const mylogs=require('./routes/mylog')
const users=require('./routes/user')

const app= express()
app.use(express.json())
app.use(cors())
app.use('/api/mylogs',mylogs)
app.use('/api/users',users)

async function connectDB(){
    try{
            await mongoose.connect(process.env.MONGO_URI)
       app.listen(process.env.PORT,()=>{
       console.log(`listen on port && connect to DB `)
})
    }catch(error){
               console.log(error)

    }
}
connectDB()