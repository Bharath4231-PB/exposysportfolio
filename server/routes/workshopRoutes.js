const express = require('express');
const router = express.Router();
const workshopController = require('../controllers/workshopController');

router.post('/register', workshopController.registerWorkshop);

module.exports = router;
