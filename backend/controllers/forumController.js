const { uploadBuffer } = require('../utils/uploadToCloudinary');
const ForumPost = require('../models/ForumPost');
const { moderatePost } = require('../services/moderationService');
const cloudinary = require('../config/cloudinary');
const fs = require('fs');

exports.createPost = async (req, res) => {
    const { content, anonymous } = req.body;
    const user_id = req.user.id;
    let media_url = '';

    if (!content || !content.trim()) {
        return res.status(400).json({ msg: 'Post content is required' });
    }

    try {
        if (req.file) {
            const result = await uploadBuffer(req.file, {
                folder: 'forum_posts',
                resource_type: "auto"
            });
            media_url = result.secure_url;
        }

        // Flag crisis or abusive posts for moderators
        const { flagged: isFlagged } = moderatePost(content);

        const newPost = new ForumPost({
            user_id,
            content,
            anonymous: anonymous || false,
            flagged: isFlagged,
            media_url
        });

        const post = await newPost.save();
        res.status(201).json(post);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getPosts = async (req, res) => {
    try {
        const posts = await ForumPost.find().populate('user_id', 'name anonymous_flag profile_picture').sort({ timestamp: -1 });
        res.json(posts);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.deletePost = async (req, res) => {
    const { id } = req.params;

    try {
        const post = await ForumPost.findById(id);
        if (!post) {
            return res.status(404).json({ msg: 'Post not found' });
        }

        // Only the owner or an admin can delete a post
        if (post.user_id.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        // Delete from Cloudinary if a media_url exists
        if (post.media_url) {
            const publicId = post.media_url.split('/').pop().split('.')[0];
            const folderMatch = post.media_url.match(/upload\/v\d+\/([^\/]+)\/[^\/]+\.\w+$/);
            const folder = folderMatch ? folderMatch[1] : 'forum_posts';
            await cloudinary.uploader.destroy(`${folder}/${publicId}`);
        }

        await post.deleteOne();
        res.json({ msg: 'Post removed' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
