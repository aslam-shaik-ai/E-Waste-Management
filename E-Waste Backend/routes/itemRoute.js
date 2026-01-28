const express=require('express')
const {createItem, getAllItems, getItemById, updateItem, deleteItem}=require('../controllers/itemController')
const auth=require('../middleware/validations/auth')
const adminOnly=require('../middleware/validations/adminOnly')
const { validateItem } = require('../middleware/validations/itemValidation')
const router=express.Router()

router.post('/item', auth, adminOnly, validateItem, createItem)
router.get('/items', auth, getAllItems)
router.get('/item/:id', auth, getItemById)
router.put('/item/:id', auth, adminOnly, validateItem, updateItem)
router.delete('/item/:id', auth, adminOnly, deleteItem)

module.exports=router