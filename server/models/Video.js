const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String, required: true },
  type: { type: String, enum: ['youtube', 'local'], required: true },
  thumbnail: { type: String }
});

module.exports = mongoose.model('Video', videoSchema);
