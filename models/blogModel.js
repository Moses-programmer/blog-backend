// This defines how a blog post looks in MongoDB.
const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },

    content: {
        type: String,
        required: true
    },

    author: {
        type: String,
        default: "Anonymous"
    },

    created_at: {
        type: Date,
        default: Date.now
    }


});
const Blog = mongoose.model("Blog", blogSchema);
module.exports = Blog;