// Create the first admin from ADMIN_EMAIL / ADMIN_PASSWORD (admins can't self-register).
const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function ensureAdmin() {
    const { ADMIN_EMAIL: email, ADMIN_PASSWORD: password } = process.env;
    if (!email || !password) return;
    const existing = await User.findOne({ email });
    if (existing) {
        if (existing.role !== 'admin') {
            existing.role = 'admin';
            existing.isVerified = true;
            await existing.save();
            console.log(`Promoted ${email} to admin`);
        }
        return;
    }
    await new User({
        name: process.env.ADMIN_NAME || 'MindSpace Admin',
        email,
        password_hash: await bcrypt.hash(password, 10),
        role: 'admin',
        isVerified: true,
    }).save();
    console.log(`Created admin account ${email}`);
}

module.exports = { ensureAdmin };
