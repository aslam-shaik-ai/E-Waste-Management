
const express=require('express')
const router=express.Router()
const { createCollection, getAllCollections, updateCollection, deleteCollection, assignTechnician, getAssignedCollection, markPicked, markCompleted, getMyCollections, getCollectionById }=require('../controllers/collectionController')
const auth = require('../middleware/validations/auth')
const adminOnly = require('../middleware/validations/adminOnly')
const technicianOnly = require('../middleware/validations/technicianOnly')
const { validateCreateCollection } = require('../middleware/validations/collectionValidation')
const { validateAssignTechnician } = require('../middleware/validations/assignTechnicianValidation')

router.post('/collection', auth, validateCreateCollection, createCollection)
router.get('/userCollection', auth, getMyCollections)
router.get('/collections', auth, adminOnly, getAllCollections)
router.get('/collection/:id', auth, getCollectionById)
router.get('/collections/assigned', auth, technicianOnly, getAssignedCollection)
router.put('/collection/:id', updateCollection)
router.put('/collection/assign/:id', auth, adminOnly, validateAssignTechnician, assignTechnician)
router.put('/collection/pick/:id', auth, technicianOnly, markPicked)
router.put('/collection/complete/:id', auth, technicianOnly, markCompleted)
router.delete('/collection/:id', deleteCollection)


module.exports=router