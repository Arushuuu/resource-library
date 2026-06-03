const User = require('../models/User'); // We will create this model next
const bcrypt = require('bcrypt');

// Display Registration Form (GET)
exports.user_register_get = (req, res) => {
    res.render('register', { title: 'Create an Account', error: null });
};

// Handle Registration Form Submission (POST)
exports.user_register_post = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        // Check if user already exists
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.render('register', { title: 'Create an Account', error: 'Username already taken.' });
        }

        // Hash the password for security
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save new user to the database
        const newUser = new User({
            username: username,
            password: hashedPassword
        });
        await newUser.save();

        // Redirect to login page after successful registration
        res.redirect('/users/login');
    } catch (err) {
        return next(err);
    }
};

// Display Login Form (GET)
exports.user_login_get = (req, res) => {
    res.render('login', { title: 'Login', error: null });
};

// Handle Login Form Submission (POST)
exports.user_login_post = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        // Find user by username
        const user = await User.findOne({ username });
        if (!user) {
            return res.render('login', { title: 'Login', error: 'Invalid username or password.' });
        }

        // Check if password matches
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.render('login', { title: 'Login', error: 'Invalid username or password.' });
        }

        // If successful, save user data into the session
        req.session.user = { id: user._id, username: user.username };
        
        // Redirect to their profile
        res.redirect('/users/profile');
    } catch (err) {
        return next(err);
    }
};

// Handle Logout
exports.user_logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect('/');
    });
};

// Display User Profile (GET)
exports.user_profile = (req, res) => {
    if (req.session && req.session.user) {
        res.render('profile', { title: 'My Account', user: req.session.user });
    } else {
        res.redirect('/users/login');
    }
};