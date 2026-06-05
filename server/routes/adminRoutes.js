const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, isAdmin } = require('../middleware/auth');

// All routes here require verification and admin privileges
router.use(verifyToken, isAdmin);

// User management
router.get('/users', adminController.getUsers);

// Contact Messages management
router.get('/messages', adminController.getMessages);
router.delete('/messages/:id', adminController.deleteMessage);

// Career Applications management
router.get('/applications', adminController.getApplications);
router.patch('/applications/:id/status', adminController.updateCareerStatus);
router.delete('/applications/:id', adminController.deleteCareer);

// Internship Applications management
router.get('/internships', adminController.getInternships);
router.patch('/internships/:id/status', adminController.updateInternshipStatus);
router.delete('/internships/:id', adminController.deleteInternship);

// Workshop Registrations management
router.get('/workshops', adminController.getWorkshops);
router.patch('/workshops/:id/status', adminController.updateWorkshopStatus);
router.delete('/workshops/:id', adminController.deleteWorkshop);

module.exports = router;
