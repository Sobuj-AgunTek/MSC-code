// src/validators/index.js
const { body } = require('express-validator');

const loginRules = [
  body('username').trim().notEmpty().withMessage('Username is required.'),
  body('password').notEmpty().withMessage('Password is required.'),
];

const applicationRules = [
  body('name_en').trim().notEmpty().withMessage('English name is required.'),
  body('name_bn').trim().notEmpty().withMessage('Bangla name is required.'),
  body('date_of_birth').isISO8601().withMessage('Valid date of birth is required.'),
  body('mobile').trim().matches(/^01[3-9]\d{8}$/).withMessage('Valid Bangladeshi mobile number is required.'),
  body('gender').isIn(['male', 'female']).withMessage('Gender is invalid.'),
  body('blood_group').optional({ checkFalsy: true }).isIn(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']),
  body('prev_school').trim().notEmpty().withMessage('Previous school is required.'),
  body('board').notEmpty().withMessage('Board is required.'),
  body('passing_year').isInt({ min: 2000, max: 2100 }).withMessage('Passing year is invalid.'),
  body('gpa').isFloat({ min: 0, max: 5 }).withMessage('GPA must be between 0 and 5.'),
  body('ssc_roll').trim().notEmpty().withMessage('SSC roll is required.'),
  body('ssc_registration').trim().notEmpty().withMessage('SSC registration is required.'),
  body('father_name').trim().notEmpty().withMessage("Father's name is required."),
  body('mother_name').trim().notEmpty().withMessage("Mother's name is required."),
  body('present_address').trim().notEmpty().withMessage('Present address is required.'),
  body('permanent_address').trim().notEmpty().withMessage('Permanent address is required.'),
];

const noticeRules = [
  body('title').trim().notEmpty().withMessage('Title is required.'),
  body('notice_date').isISO8601().withMessage('Valid notice date is required.'),
];

module.exports = { loginRules, applicationRules, noticeRules };
