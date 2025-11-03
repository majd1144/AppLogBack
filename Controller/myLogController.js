const userModelController = require('../models/mylogModel');
const mongoose=require('mongoose');



const getAllLogs= async(req,res)=>{
    try{
      const user_id = req.user._id; 
     const logs=  await userModelController.find({user_id}).sort({createdAt:-1});
       res.status(200).json(logs);

    }catch(error){
        res.status(400).json({message:error.message});
    }
}



const getSingleLogs= async(req,res)=>{
    try{
      const {id}=req.params;
      if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'No such log'});
      }
      const log= await userModelController.findById(id)
  if (!log) {
        return res.status(404).json({ error: 'No such log' });
    }
    res.status(200).json(log);

}catch(error){
    res.status(500).json({message: error.message});
}

}


 const postLog = async(req,res)=>{
   
        const {title,company,location,description}=req.body
        if(!title || !company ){
            return res.status(400).json({message:'Please fill all the fields'});}
             try {
                const log = await userModelController.create(
                    {
                        title,
                        company,
                        location,
                        description,
                        user_id: req.user._id
                    }
                );
        res.status(200).json(log);
    } catch (error) {
        res.status(400).json({message:error.message});
    }}
 


 const deleteLog= async(req,res)=>{
    
      const {id}=req.params;
      if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'No such log'});
      }
      const log= await userModelController.findOneAndDelete({ _id: id })
  if (!log) {
        return res.status(404).json({ error: 'No such log' });
    }   
    res.status(200).json(log);
 }

const updateleLog= async(req,res)=>{
          const {id}=req.params;
          if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({error:'No such log'});
      }
    
      
      const log= await userModelController.findOneAndUpdate(
        { _id: id },
        { ...req.body},
        { new: true }
    )
  if (!log) {
        return res.status(404).json({ error: 'No such log' });
    }   
    res.status(200).json(log);
}
module.exports={
    getAllLogs,
    getSingleLogs,
    postLog,
    deleteLog,
    updateleLog
}