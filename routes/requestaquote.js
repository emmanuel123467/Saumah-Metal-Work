const express = require('express');
const router = express.Router();

const { createQuote, getAllQuote, getOneQuote, deleteQuote } = require('../controllers/requestaquote');
const { quoteValidation } = require('../middleware/validation');

router.post('/createQuote', quoteValidation, createQuote);
router.get('/getall', getAllQuote);
router.get('/getone/:id', getOneQuote);
router.delete('/deleteQuote/:id', deleteQuote);

module.exports = router;