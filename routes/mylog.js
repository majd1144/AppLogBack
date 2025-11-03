const express =require('express')
const router=express.Router()
const {   
    getAllLogs,
    getSingleLogs,
    postLog,
    deleteLog,
    updateleLog}=require('../Controller/myLogController')
const requireAuth=require('../middleware/requireAuth')
router.use(requireAuth)
router.get('/',getAllLogs)
router.get('/:id',getSingleLogs)
router.post('/',postLog)
router.delete('/:id',deleteLog)
router.patch('/:id',updateleLog)
module.exports=router                                           