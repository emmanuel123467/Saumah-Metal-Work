const mongoose = require('mongoose');

const quoteSchema = new mongoose.Schema({
  fullName: { 
    type: String, 
    required: true },
  companyName: { 
    type: String },
  emailAddress: { 
    type: String, 
    required: true },
  phoneNumber: { 
    type: String, 
    required: true },
  projectName: { 
    type: String, 
    required: true },
  projectType: { 
    type: String,
    enum: ['New Project', 'Repair and Maintainance', 'Upgrade and Expansion', 'Replacement', 'Installation and Erection', 'Inspection and Assessment','Others'],
    required: true },
  serviceType: { 
    type: String,
    enum: ['Site Offices and portable buildings', 'Erection Project', 'Pipping and Pipline Works', 'Street Structural Fabrication', 'Mechanical Works and Installation', 'Wrought Iron Furniture','Others'],
    required: true },
  projectLocation: { 
    type: String,
    required: true },
  projectDescription: { 
    type: String, 
    required: true },
  projectBudget: { 
    type: String,
    enum: ['below 5 Million', '5 Million - 20 million', '20 Million - 50 million', '50 Million - 100 million', 'above 100 Million', 'Not yet determined'],
    required: true },
  agreeToContact: { 
    type: Boolean, 
    default: false },
  projectTimeline: { 
    type: String,
    enum: ['Less then 1 Month', '1 - 3 months', '3 - 6 months', 'above 6 months', 'Long term project', 'Not yet determined'],
    required: true },
  
  image: [{
      imagePath: {
        type: String,
        defualt: null
      },
      imageId: {
        type: String,
        defualt: null
    }}],
}, { timestamps: true });

const Quote = mongoose.model('Quote', quoteSchema);
module.exports = Quote