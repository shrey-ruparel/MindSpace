// Upload a multer in-memory file (memoryStorage) straight to Cloudinary.
const streamifier = require('streamifier');
const cloudinary = require('../config/cloudinary');

function uploadBuffer(file, options = {}) {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
        return Promise.reject(Object.assign(new Error('File uploads are not configured (CLOUDINARY_* env vars missing)'), { status: 503 }));
    }
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
            if (error) reject(error);
            else resolve(result);
        });
        streamifier.createReadStream(file.buffer).pipe(stream);
    });
}

module.exports = { uploadBuffer };
