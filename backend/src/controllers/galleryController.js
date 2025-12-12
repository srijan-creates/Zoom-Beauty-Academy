const Gallery = require("../models/gallerySchema");
const { uploadImage, deleteImagefromCloudinary } = require("../utils/uploadImage");
const fs = require("fs");

// CREATE gallery image
async function createGalleryItem(req, res) {
    try {
        const { userId, imageAlt } = req.body;

        if (!req.file) {
            return res.status(400).json({ success: false, message: "Image is required" });
        }

        const imagePath = req.file.path;

        // Upload to Cloudinary
        const upload = await uploadImage(imagePath);

        // Delete local temp file
        fs.unlink(imagePath, (err) => {
            if (err) console.error("Temp file delete error:", err);
        });

        const newItem = new Gallery({
            userId: req.user?._id || userId,
            imageId: upload.public_id,
            imageUrl: upload.secure_url,
            imageAlt
        });

        await newItem.save();

        res.status(201).json({
            success: true,
            message: "Gallery item created successfully",
            data: newItem
        });

    } catch (error) {
        console.error("Error creating gallery item:", error);
        res.status(500).json({ success: false, message: "Server error", error });
    }
}


// GET all gallery items
async function getGallery(req, res) {
    try {
        const items = await Gallery.find().populate("userId", "name email");
        res.status(200).json({ success: true, data: items });
    } catch (error) {
        console.error("Error fetching gallery:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


// DELETE a gallery item
async function deleteGalleryItem(req, res) {
    const { id } = req.params;

    try {
        const item = await Gallery.findById(id);

        if (!item) {
            return res.status(404).json({ success: false, message: "Gallery item not found" });
        }

        // Delete image from Cloudinary
        await deleteImagefromCloudinary(item.imageId);

        // Delete from DB
        await item.deleteOne();

        res.status(200).json({ success: true, message: "Gallery item deleted successfully" });

    } catch (error) {
        console.error("Error deleting gallery item:", error);
        res.status(500).json({ success: false, message: "Server error", error });
    }
}


module.exports = {
    createGalleryItem,
    getGallery,
    deleteGalleryItem
};
