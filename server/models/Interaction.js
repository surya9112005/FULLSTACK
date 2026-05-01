const mongoose = require('mongoose');

const interactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  video: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true },
  type: { type: String, enum: ['like', 'comment'], required: true },
  commentText: { type: String },
}, { timestamps: true });

interactionSchema.index({ video: 1, user: 1, type: 1 }, { unique: false });

module.exports = mongoose.model('Interaction', interactionSchema);
