const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/streamforge';

  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI not set, using local MongoDB fallback.');
  }

  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });

  console.log(`MongoDB connected to ${uri}`);
};

module.exports = connectDB;
