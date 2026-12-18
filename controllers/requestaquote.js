const Quote = require('../models/requestaquote');
const cloudinary = require('cloudinary').v2;

const createQuote = async (req, res) => {
  try {
    const {
      fullName,
      companyName,
      emailAddress,
      phoneNumber,
      projectName,
      projectType,
      serviceType, // Fixed capitalization to match schema
      projectLocation,
      projectDescription,
      projectBudget,
      agreeToContact,
      projectTimeline
    } = req.body;

    if (!fullName || !emailAddress || !phoneNumber || !companyName || !projectName || !projectType || !serviceType || !projectLocation || !projectDescription || !projectBudget || !agreeToContact || !projectTimeline) {
      return res.status(400).json({ success: false, message: 'Please fill all required fields' });
    }

    const uploadedDocuments = [];

    // Handle files whether Multer uses .fields() (req.files.documents) or .array() (req.files)
    const fileList = req.files?.documents || (Array.isArray(req.files) ? req.files : []);

    if (fileList.length > 0) {
      for (const file of fileList) {
        const result = await cloudinary.uploader.upload(file.path, {
          resource_type: 'auto' // Allows PDFs, Word docs, etc., not just images
        });

        uploadedDocuments.push({
          fileUrl: result.secure_url,
          fileId: result.public_id
        });
      }
    }

    // Pass all fields INCLUDING documents to Quote.create
    const newQuote = await Quote.create({
      fullName,
      companyName,
      emailAddress,
      phoneNumber,
      projectName,
      projectType,
      serviceType,
      projectLocation,
      projectDescription,
      projectBudget,
      agreeToContact,
      projectTimeline,
      documents: uploadedDocuments
    });

    res.status(201).json({
      success: true,
      message: 'Quote sent successfully. Our team will get back to you.',
      data: newQuote
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



const getAllQuote = async (req, res) => {
  try {
    const quote = await Quote.find().sort({ createdAt: -1 });
    res.json({ success: true, count: quote.length, data: quote });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const getOneQuote = async (req, res) => {
  try {
    const quote = await Quote.findById(req.params.id);
    if (!quote) return res.status(404).json({ success: false, message: 'Quote not found' });
    res.json({ success: true, data: quote });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const deleteQuote = async (req, res) => {
  try {
    await Quote.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Quote deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createQuote, getAllQuote, getOneQuote, deleteQuote };