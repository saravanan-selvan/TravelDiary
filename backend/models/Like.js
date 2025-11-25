const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  trip: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trip',
    required: true
  }
}, {
  timestamps: true
});

// Ensure one like per user per trip
likeSchema.index({ user: 1, trip: 1 }, { unique: true });

module.exports = mongoose.model('Like', likeSchema);
