const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// All routes here require verification and admin privileges
router.use(verifyToken, isAdmin);

router.get('/users', adminController.getUsers);
router.get('/messages', adminController.getMessages);
router.get('/applications', adminController.getApplications);

module.exports = router;
