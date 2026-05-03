const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true,
  },
  xp: {
    type: Number,
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  examples: {
    type: String,
    required: true,
  },
  approach: {
    type: String,
    required: true,
  },
  language: {
    type: String,
    required: true,
  },
  testCases: [{
    input: String,
    expectedOutput: String,
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Problem', problemSchema);