const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  approveStatus: {
    type: String,
    required: true,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending' // Requirement: must default to pending
  },
  // This links the blog to your "Role" model
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', 
    required: true
  },
  dateCreated: {
    type: Date,
    default: Date.now // Requirement: must have a date created
  }
});

module.exports = mongoose.model('Blog', blogSchema);