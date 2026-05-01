const cloudinary = require('cloudinary').v2;

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const cloudApiKey = process.env.CLOUDINARY_API_KEY;
const cloudApiSecret = process.env.CLOUDINARY_API_SECRET;
const invalidPlaceholders = ['your-cloud-name', 'your-api-key', 'your-api-secret', 'Root', 'root'];
const hasCloudinaryConfig =
  cloudName &&
  cloudApiKey &&
  cloudApiSecret &&
  !invalidPlaceholders.includes(cloudName) &&
  !invalidPlaceholders.includes(cloudApiKey) &&
  !invalidPlaceholders.includes(cloudApiSecret);

if (hasCloudinaryConfig) {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: cloudApiKey,
    api_secret: cloudApiSecret,
  });
}

module.exports = {
  ...cloudinary,
  isConfigured: hasCloudinaryConfig,
};
