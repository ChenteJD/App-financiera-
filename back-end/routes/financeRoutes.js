const express = require('express');
const router = express.Router();
const financeController = require('../controllers/financeController');

router.get('/dashboard', financeController.getDashboardData);
router.post('/goal', financeController.setGoal);
router.post('/transaction', financeController.addTransaction);

module.exports = router;
