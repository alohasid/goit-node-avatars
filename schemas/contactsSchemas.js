import Joi from "joi";

export const createContactSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(50)
        .required()
        .messages({
            "string.base": "Name should be a string",
            "string.empty": "Name is required",
            "any.required": "Name is required",
            "string.min": "Name must be at least 2 characters long",
            "string.max": "Name must be at most 50 characters long"
        }),

    email: Joi.string()
        .email({ minDomainSegments: 2, tlds: { allow: ["com", "net", "org", "ua"] } })
        .required()
        .messages({
            "string.email": "Invalid email format",
            "any.required": "Email is required"
        }),

    phone: Joi.string()
        .pattern(/^\+?\d{9,15}$/)
        .required()
        .messages({
            "string.pattern.base": "Phone number must be 9-15 digits, optional + prefix",
            "any.required": "Phone is required"
        })
});

export const updateContactSchema = Joi.object({
    name: Joi.string()
        .min(2)
        .max(50)
        .messages({
            "string.base": "Name should be a string",
            "string.min": "Name must be at least 2 characters long",
            "string.max": "Name must be at most 50 characters long"
        }),

    email: Joi.string()
        .email({ minDomainSegments: 2, tlds: { allow: ["com", "net", "org", "ua"] } })
        .messages({
            "string.email": "Invalid email format"
        }),

    phone: Joi.string()
        .pattern(/^\+?\d{9,15}$/)
        .messages({
            "string.pattern.base": "Phone number must be 9-15 digits, optional + prefix"
        })
})
    .min(1)
    .messages({
        "object.min": "Body must have at least one field"
    });