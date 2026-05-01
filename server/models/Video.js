const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true },
  description: { type: String, default: '' },
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  uploaderUsername: { type: String, required: true },
  videoUrl: { type: String, required: true },
  filePath: { type: String, required: true },
  durationSeconds: { type: Number, default: 0 },
  tags: [String],
  viewCount: { type: Number, default: 0 },
  likeCount: { type: Number, default: 0 },
  contentType: { type: String, required: true },
}, { timestamps: true });

videoSchema.index({ title: 1, createdAt: -1 });

module.exports = mongoose.model('Video', videoSchema);
