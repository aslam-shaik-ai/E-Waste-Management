const express=require('express')
const { getServer } = require('../controllers/renderServer')
const router=express.Router()

router.get('/start', getServer)

module.exports=router