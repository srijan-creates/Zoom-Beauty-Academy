const { body, validationResult } = require('express-validator');

const registerValidation = [
    body('email')
        .isEmail()
        .withMessage('Invalid email format')
        .normalizeEmail()
        .trim(),
    body('name')
        .trim()
        .escape()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters'),
    body('phone')
        .trim()
        .escape()
        .matches(/^[\d+\-\s()]+$/)
        .withMessage('Invalid phone number format'),
    body('password')
        .isLength({ min: 8 })
        .withMessage('Password must be at least 8 characters')
        .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
        .withMessage('Password must contain uppercase, lowercase, number, and special character'),
];

// Validation rules for login
const loginValidation = [
    body('email')
        .isEmail()
        .withMessage('Invalid email format')
        .normalizeEmail()
        .trim(),
    body('password')
        .notEmpty()
        .withMessage('Password is required'),
];

// Validation rules for course creation
const courseValidation = [
    body('title')
        .trim()
        .escape()
        .isLength({ min: 3, max: 200 })
        .withMessage('Title must be between 3 and 200 characters'),
    body('price')
        .isNumeric()
        .withMessage('Price must be a number'),
    body('numberOfSessions')
        .trim()
        .escape(),
    body('period')
        .trim()
        .escape(),
];

// Validation rules for service creation
const serviceValidation = [
    body('title')
        .trim()
        .escape()
        .isLength({ min: 3, max: 200 })
        .withMessage('Title must be between 3 and 200 characters'),
    body('description')
        .trim()
        .escape()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Description must be between 10 and 1000 characters'),
];

// Validation rules for blog creation
const blogValidation = [
    body('title')
        .trim()
        .escape()
        .isLength({ min: 3, max: 200 })
        .withMessage('Title must be between 3 and 200 characters'),
    body('content')
        .trim()
        .escape()
        .isLength({ min: 10 })
        .withMessage('Content must be at least 10 characters'),
];

// Validation rules for booking
const bookingValidation = [
    body('name')
        .trim()
        .escape()
        .isLength({ min: 2, max: 100 })
        .withMessage('Name must be between 2 and 100 characters'),
    body('email')
        .isEmail()
        .withMessage('Invalid email format')
        .normalizeEmail()
        .trim(),
    body('phone')
        .trim()
        .escape(),
    body('bookDate')
        .isISO8601()
        .withMessage('Invalid date format'),
    body('bookTime')
        .matches(/^([01]\d|2[0-3]):([0-5]\d)$/)
        .withMessage('Invalid time format'),
];

// Middleware to handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array().map(err => ({
                field: err.path,
                message: err.msg
            }))
        });
    }
    next();
};

module.exports = {
    registerValidation,
    loginValidation,
    courseValidation,
    serviceValidation,
    blogValidation,
    bookingValidation,
    handleValidationErrors
};
