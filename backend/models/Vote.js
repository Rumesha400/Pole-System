const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  option: { type: String, enum: ['Option1', 'Option2', 'Option3'], required: true }
});

module.exports = mongoose.model('Vote', voteSchema);
