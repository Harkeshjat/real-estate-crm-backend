const express = require('express');
const router = express.Router();
const { addDeal, getDeals, updateStage } = require('../controllers/dealController');

router.post('/add', addDeal);
router.get('/all', getDeals);
router.put('/update-stage/:id', updateStage); // Stage update karne ka rasta

module.exports = router;