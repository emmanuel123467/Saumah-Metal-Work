const Joi = require("joi");

const enquiryValidation = async (req, res, next) => {
const enquirySchema = Joi.object({
  fullName: Joi.string().min(3).max(50).required()
    .messages({
      "string.empty": "Full name is required",
      "string.min": "Full name must be at least 3 characters",
      "string.max": "Full name cannot exceed 50 characters",
      "any.required": "Full name is required"
    }),

  company: Joi.string().max(100).allow("", null)
    .messages({
      "string.max": "Company name cannot exceed 100 characters"
    }),

  emailAddress: Joi.string().email().required()
    .messages({
      "string.empty": "Email is required",
      "string.email": "Enter a valid email address",
      "any.required": "Email is required"
    }),

  phoneNumber: Joi.string().min(7).max(20).required()
    .messages({
      "string.empty": "Phone number is required",
      "string.min": "Enter a valid phone number",
      "string.max": "Phone number cannot exceed 20 characters",
      "any.required": "Phone number is required"
    }),

  enquiryType: Joi.string().required()
    .messages({
      "string.empty": "Enquiry type is required",
      "any.required": "Enquiry type is required"
    }),

  message: Joi.string().min(10).max(1000).required()
    .messages({
      "string.empty": "Message is required",
      "string.min": "Message must be at least 10 characters",
      "string.max": "Message cannot exceed 1000 characters",
      "any.required": "Message is required"
    }),

  agreeToContact: Joi.boolean().default(false)
    .messages({
      "boolean.base": "Agree to contact must be true or false"
    })
});
    const {error} = enquirySchema.validate(req.body)
    console.log(error)

    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })
    }
    next()
}

const quoteValidation = async(req, res) => {
    const quoteSchema = Joi.object({
  fullName: Joi.string().min(3).max(50).required()
    .messages({
      "string.empty": "Full name is required",
      "string.min": "Full name must be at least 3 characters",
      "string.max": "Full name cannot exceed 50 characters",
      "any.required": "Full name is required"
    }),

  companyName: Joi.string().max(100).allow("", null)
    .messages({
      "string.max": "Company name cannot exceed 100 characters"
    }),

  emailAddress: Joi.string().email().required()
    .messages({
      "string.empty": "Email is required",
      "string.email": "Enter a valid email address",
      "any.required": "Email is required"
    }),

  phoneNumber: Joi.string().min(7).max(20).required()
    .messages({
      "string.empty": "Phone number is required",
      "string.min": "Enter a valid phone number",
      "string.max": "Phone number cannot exceed 20 characters",
      "any.required": "Phone number is required"
    }),

  projectName: Joi.string().min(3).max(100).required()
    .messages({
      "string.empty": "Project name is required",
      "string.min": "Project name must be at least 3 characters",
      "string.max": "Project name cannot exceed 100 characters",
      "any.required": "Project name is required"
    }),

  projectType: Joi.string()
    .valid(
      "New Project",
      "Repair and Maintainance",
      "Upgrade and Expansion",
      "Replacement",
      "Installation and Erection",
      "Inspection and Assessment",
      "Others"
    )
    .required()
    .messages({
      "string.empty": "Project type is required",
      "any.only": "Select a valid project type",
      "any.required": "Project type is required"
    }),

  serviceType: Joi.string()
    .valid(
      "Site Offices and portable buildings",
      "Erection Project",
      "Pipping and Pipline Works",
      "Street Structural Fabrication",
      "Mechanical Works and Installation",
      "Wrought Iron Furniture",
      "Others"
    )
    .required()
    .messages({
      "string.empty": "Service type is required",
      "any.only": "Select a valid service type",
      "any.required": "Service type is required"
    }),

  projectLocation: Joi.string().min(3).max(150).required()
    .messages({
      "string.empty": "Project location is required",
      "string.min": "Project location must be at least 3 characters",
      "string.max": "Project location cannot exceed 150 characters",
      "any.required": "Project location is required"
    }),

  projectDescription: Joi.string().min(10).max(2000).required()
    .messages({
      "string.empty": "Project description is required",
      "string.min": "Project description must be at least 10 characters",
      "string.max": "Project description cannot exceed 2000 characters",
      "any.required": "Project description is required"
    }),

  projectBudget: Joi.string()
    .valid(
      "below 5 Million",
      "5 Million - 20 million",
      "20 Million - 50 million",
      "50 Million - 100 million",
      "above 100 Million",
      "Not yet determined"
    )
    .required()
    .messages({
      "string.empty": "Project budget is required",
      "any.only": "Select a valid project budget",
      "any.required": "Project budget is required"
    }),

  agreeToContact: Joi.boolean().default(false)
    .messages({
      "boolean.base": "Agree to contact must be true or false"
    }),

  projectTimeline: Joi.string()
    .valid(
      "Less then 1 Month",
      "1 - 3 months",
      "3 - 6 months",
      "above 6 months",
      "Long term project",
      "Not yet determined"
    )
    .required()
    .messages({
      "string.empty": "Project timeline is required",
      "any.only": "Select a valid project timeline",
      "any.required": "Project timeline is required"
    }),

  image: Joi.array().items(
    Joi.object({
      imagePath: Joi.string().allow("", null).default(null),
      imageId: Joi.string().allow("", null).default(null)
    })
  ).optional()
});

    const {error} = quoteSchema.validate(req.body)

    if(error){
        return res.status(400).json({
            message: error.details[0].message
        })
    }
    next()
}

module.exports = {
   enquiryValidation,
    quoteValidation
};
