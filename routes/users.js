const express = require('express');
const router = express.Router();

// Import the user controller
const user_controller = require('../controllers/userController');

// Registration Routes
router.get('/register', user_controller.user_register_get);
router.post('/register', user_controller.user_register_post);

// Login Routes
router.get('/login', user_controller.user_login_get);
router.post('/login', user_controller.user_login_post);

// Logout Route
router.get('/logout', user_controller.user_logout);

// Profile Route
router.get('/profile', user_controller.user_profile);

module.exports = router;