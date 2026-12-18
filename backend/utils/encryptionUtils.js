const crypto = require('crypto');

const algorithm = 'aes-256-cbc';
const IV_LENGTH = 16;

// Derive a 32-byte key from ENCRYPTION_KEY so any strong secret works.
function getKey() {
    const secret = process.env.ENCRYPTION_KEY;
    if (!secret) throw new Error('ENCRYPTION_KEY is not set');
    return crypto.createHash('sha256').update(secret).digest();
}

const encrypt = (text) => {
    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(algorithm, getKey(), iv);
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return { iv: iv.toString('hex'), encryptedData: encrypted };
};

const decrypt = (encryptedData, iv) => {
    const decipher = crypto.createDecipheriv(algorithm, getKey(), Buffer.from(iv, 'hex'));
    let decrypted = decipher.update(encryptedData, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
};

module.exports = { encrypt, decrypt };
