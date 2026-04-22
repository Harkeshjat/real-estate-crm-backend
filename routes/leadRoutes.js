const express = require('express');
const router = express.Router();
const { addLead, getLeads } = require('../controllers/leadController');
const auth = require('../middleware/auth'); // Middleware Import

// Ab bina login ke koi lead nahi dekh payega
router.post('/add', auth, addLead);
router.get('/all', auth, getLeads);

module.exports = router;