const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// @route   POST api/auth/register
// @desc    Register a student or company
// @access  Public
router.post('/register', authController.register);

// @route   POST api/auth/login
// @desc    Login a student, company, or admin
// @access  Public
router.post('/login', authController.login);

// @route   POST api/auth/forgot-password
// @desc    Mock request reset link or update password
// @access  Public
router.post('/forgot-password', authController.forgotPassword);

module.exports = router;
