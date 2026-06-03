require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const path = require('path');

const indexRouter = require('./routes/resources');
const usersRouter = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

// Database Connection
const mongoDB = process.env.MONGO_URI;
// New clean code
mongoose.connect(mongoDB);
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));

// Template Engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Sessions for Logins
app.use(session({
  secret: 'library-secret-key',
  resave: false,
  saveUninitialized: true
}));

// Global variable middleware (Allows templates to know if a user is logged in)
app.use((req, res, next) => {
    res.locals.currentUser = req.session.user || null;
    next();
});

// Routes mapping
app.use('/', indexRouter);
app.use('/users', usersRouter);

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));