const express = require('express');
const router = express.Router();
const { createEnquiry, getAllEnquiries, getOneEnquiry, deleteEnquiry } = require('../controllers/Enquirycontroller');
const { enquiryValidation } = require('../middleware/validation');

router.post('/createenquiry', enquiryValidation,  createEnquiry);
router.get('/getall', getAllEnquiries);
router.get('/getone/:id', getOneEnquiry);
router.delete('/deleteenquiry/:id', deleteEnquiry);

module.exports = router;