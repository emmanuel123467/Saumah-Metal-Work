const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  fullName: { 
    type: String, 
    required: true },
  company: { 
    type: String },
  emailAddress: { 
    type: String, 
    required: true },
  phoneNumber: { 
    type: String, 
    required: true },
  enquiryType: { 
    type: String, 
    required: true },
  message: { 
    type: String, 
    required: true },
  agreeToContact: { 
    type: Boolean, 
    default: false }
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', enquirySchema);