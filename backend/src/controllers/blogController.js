const Blog = require('../models/blogSchema');
const { uploadImage, deleteImagefromCloudinary } = require('../utils/uploadImage');
const fs = require('fs');

async function createBlogPost(req, res) {
    try {
        const { userId, title, description, innerText } = req.body;
        let imageUrl = "";
        let imagePublicId = "";

        if (req.file) {
            const imagePath = req.file.path;

            const cloudinaryResponse = await uploadImage(imagePath);
            imageUrl = cloudinaryResponse.secure_url;
            imagePublicId = cloudinaryResponse.public_id;

            fs.unlink(imagePath, err => {
                if (err) console.error("Error removing temp file:", err);
            });
        }

        const newBlogPost = new Blog({
            userId: req.user?._id || userId,
            title,
            description,
            innerText: innerText || description,
            image: imageUrl,
            imageUrl: imagePublicId
        });

        await newBlogPost.save();
        res.status(201).json({ success: true, message: 'Blog post created successfully', data: newBlogPost });
    } catch (error) {
        console.error('Error creating blog post:', error);
        res.status(500).json({ success: false, message: 'Error creating blog post', error });
    }
}


// Get all blog posts
async function getAllBlogPosts(req, res) {
    try {
        const blogPosts = await Blog.find().populate('userId', 'name email');
        res.status(200).json({ success: true, data: blogPosts });
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        res.status(500).json({ success: false, message: 'Error fetching blog posts', error });
    }
}


// Get blog by ID
async function getBlogPostById(req, res) {
    const { id } = req.params;
    try {
        const blogPost = await Blog.findById(id).populate('userId', 'name email');
        if (!blogPost) {
            return res.status(404).json({ success: false, message: 'Blog post not found' });
        }
        res.status(200).json({ success: true, data: blogPost });
    } catch (error) {
        console.error('Error fetching blog post:', error);
        res.status(500).json({ success: false, message: 'Error fetching blog post', error });
    }
}


// Update blog post
async function updateBlogPost(req, res) {
    const { id } = req.params;
    const { title, description, innerText } = req.body;

    let newImageUrl = "";
    let newPublicId = "";

    try {
        const blogPost = await Blog.findById(id);
        if (!blogPost) {
            return res.status(404).json({ success: false, message: 'Blog post not found' });
        }

        // If new image uploaded
        if (req.file) {
            const imagePath = req.file.path;

            // Delete old image from Cloudinary
            if (blogPost.imageUrl) {
                await deleteImagefromCloudinary(blogPost.imageUrl);
            }

            const cloudinaryResponse = await uploadImage(imagePath);
            newImageUrl = cloudinaryResponse.secure_url;
            newPublicId = cloudinaryResponse.public_id;

            // Delete local temp file
            fs.unlink(imagePath, err => {
                if (err) console.error("Error removing temp file:", err);
            });
        }

        // Update fields
        blogPost.title = title || blogPost.title;
        blogPost.description = description || blogPost.description;
        blogPost.innerText = innerText || description || blogPost.innerText;
        blogPost.image = newImageUrl || blogPost.image;
        blogPost.imageUrl = newPublicId || blogPost.imageUrl;

        await blogPost.save();
        res.status(200).json({ success: true, message: 'Blog post updated successfully', data: blogPost });
    } catch (error) {
        console.error('Error updating blog post:', error);
        res.status(500).json({ success: false, message: 'Error updating blog post', error });
    }
}


// Delete blog post
async function deleteBlogPost(req, res) {
    const { id } = req.params;

    try {
        const blogPost = await Blog.findById(id);
        if (!blogPost) {
            return res.status(404).json({ success: false, message: 'Blog post not found' });
        }

        // Delete Cloudinary image
        if (blogPost.imageUrl) {
            await deleteImagefromCloudinary(blogPost.imageUrl);
        }

        // Remove blog document
        await blogPost.deleteOne();

        res.status(200).json({ success: true, message: 'Blog post deleted successfully' });
    } catch (error) {
        console.error('Error deleting blog post:', error);
        res.status(500).json({ success: false, message: 'Error deleting blog post', error });
    }
}


module.exports = {
    createBlogPost,
    getAllBlogPosts,
    getBlogPostById,
    updateBlogPost,
    deleteBlogPost
};
