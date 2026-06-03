const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    username: { 
        type: String, 
        required: true, 
        unique: true, // Prevents two users from having the same username
        trim: true 
    },
    password: { 
        type: String, 
        required: true 
    }
});

module.exports = mongoose.model('User', UserSchema);