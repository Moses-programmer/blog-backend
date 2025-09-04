// (database schemas)
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,   // no duplicate usernames
        trim: true      // remove spaces before/after
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true // store emails in lowercase

    },

    password: {
        type: String,
        required: true,
        minlength: 6    // basic security rule
    },

    role: {
        type: String,
        enum: ["user", "admin"],
        default: "user"
    },

    created_at: {
        type: Date,
        default: Date.now
    }
});

//Export model
const User =mongoose.model("User", userSchema);
module.exports = User;