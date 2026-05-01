const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const cloudinary = require('../utils/cloudinary');
const { protect } = require('../middleware/auth');
const Video = require('../models/Video');
const Interaction = require('../models/Interaction');

const router = express.Router();
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
  }),
  limits: { fileSize: 4 * 1024 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['video/mp4', 'video/webm'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported video format. Only MP4 and WebM are accepted.'));
    }
  },
});

router.post('/upload', protect, upload.single('video'), async (req, res, next) => {
  try {
    const { title, description, tags } = req.body;
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: 'Video file required' });
    }

    const useCloudinary =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET;

    if (!useCloudinary) {
      const video = await Video.create({
        title: title || 'Untitled Video',
        description: description || '',
        uploader: req.user._id,
        uploaderUsername: req.user.username,
        videoUrl: file.path,
        filePath: file.path,
        durationSeconds: 0,
        contentType: file.mimetype,
        tags: tags ? tags.split(',').map((tag) => tag.trim()) : [],
      });

      return res.status(201).json({
        message: 'Upload saved locally. Cloudinary not configured.',
        fallback: true,
        video,
      });
    }

    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'video', folder: 'streamforge' },
      async (error, result) => {
        if (error) return next(error);

        const video = await Video.create({
          title: title || 'Untitled Video',
          description: description || '',
          uploader: req.user._id,
          uploaderUsername: req.user.username,
          videoUrl: result.secure_url,
          filePath: file.path,
          durationSeconds: result.duration || 0,
          contentType: file.mimetype,
          tags: tags ? tags.split(',').map((tag) => tag.trim()) : [],
        });

        res.status(201).json(video);
      }
    );

    fs.createReadStream(file.path).pipe(uploadStream);
  } catch (error) {
    next(error);
  }
});

router.get('/feed', async (req, res, next) => {
  try {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 12);
    const skip = (page - 1) * limit;
    const search = req.query.q ? { title: new RegExp(req.query.q, 'i') } : {};

    const videos = await Video.find(search)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-__v');

    const total = await Video.countDocuments(search);
    res.json({ videos, page, total, pageSize: videos.length });
  } catch (error) {
    next(error);
  }
});

router.get('/:id/stream', async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    const filePath = path.resolve(video.filePath);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Local video file missing' });
    }

    const stat = fs.statSync(filePath);
    const range = req.headers.range;
    if (!range) {
      return res.status(416).json({ message: 'Range header required' });
    }

    const parts = range.replace(/bytes=/, '').split('-');
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1;
    const chunkSize = end - start + 1;

    const stream = fs.createReadStream(filePath, { start, end });
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': chunkSize,
      'Content-Type': video.contentType,
    });

    Video.findByIdAndUpdate(video._id, { $inc: { viewCount: 1 } }).exec();
    stream.pipe(res);
  } catch (error) {
    next(error);
  }
});

router.post('/:id/like', protect, async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    await Interaction.create({ user: req.user._id, video: video._id, type: 'like' });
    const updated = await Video.findByIdAndUpdate(video._id, { $inc: { likeCount: 1 } }, { new: true });
    res.json({ likeCount: updated.likeCount });
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id).select('-__v');
    if (!video) return res.status(404).json({ message: 'Video not found' });
    res.json(video);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
