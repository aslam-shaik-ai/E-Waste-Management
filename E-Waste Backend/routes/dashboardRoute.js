const express = require('express');
const router = express.Router();
const auth = require('../middleware/validations/auth');
const adminOnly = require('../middleware/validations/adminOnly');
const technicianOnly = require('../middleware/validations/technicianOnly');
const {adminDashboard, technicianDashboard } = require('../controllers/dashboardController');

// Admin dashboard
router.get('/dashboard/admin', auth, adminOnly, adminDashboard);

// Technician dashboard
router.get('/dashboard/technician', auth, technicianOnly, technicianDashboard);

module.exports = router;
