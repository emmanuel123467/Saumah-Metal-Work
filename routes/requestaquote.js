const express = require('express');
const router = express.Router();
const upload = require('../middleware/multer')

const { createQuote, getAllQuote, getOneQuote, deleteQuote } = require('../controllers/requestaquote');
const { quoteValidation } = require('../middleware/validation');

router.post('/createQuote',upload.array('image', 3), quoteValidation, createQuote);
router.get('/getall', getAllQuote);
router.get('/getone/:id', getOneQuote);
router.delete('/deleteQuote/:id', deleteQuote);

module.exports = router;