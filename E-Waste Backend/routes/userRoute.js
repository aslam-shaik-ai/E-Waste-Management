const {createUser, createTechnician, getAllUsers, getUserById, updateUser, deleteUser, getAllTechnicians}=require('../controllers/userController')
const express=require('express')
const auth = require('../middleware/validations/auth')
const adminOnly = require('../middleware/validations/adminOnly')
const { validateCreateUser } = require('../middleware/validations/userValidation')
const { validateCreateTechnician } = require('../middleware/validations/technicianValidation')
const router=express.Router()

router.post('/user/register', validateCreateUser, createUser)
router.post('/user/technician', auth, adminOnly, validateCreateTechnician, createTechnician)
router.get('/users/technicians', auth, adminOnly, getAllTechnicians)
router.get('/users', auth, adminOnly, getAllUsers)

router.get('/users/:id', auth, getUserById)
router.put('/user/:id', auth, updateUser)
router.delete('/user/:id', auth, adminOnly, deleteUser)

module.exports=router