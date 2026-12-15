const Enquiry = require('../models/Enquiry');


const createEnquiry = async (req, res) => {
  try {
    const { fullName, company, emailAddress, phoneNumber, enquiryType, message } = req.body;

    if (!fullName || !emailAddress || !phoneNumber || !enquiryType || !message) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    const newEnquiry = await Enquiry.create({
      fullName, company, emailAddress, phoneNumber, enquiryType, message
    });

    res.status(201).json({
      success: true,
      message: 'Enquiry sent successfully. Our team will get back to you.',
      data: newEnquiry
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const getAllEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, count: enquiries.length, data: enquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const getOneEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.json({ success: true, data: enquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const deleteEnquiry = async (req, res) => {
  try {
    await Enquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Enquiry deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createEnquiry, getAllEnquiries, getOneEnquiry, deleteEnquiry };