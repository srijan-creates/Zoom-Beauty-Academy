const Services = require("../models/servicesSchema");
const { uploadImage, deleteImagefromCloudinary } = require("../utils/uploadImage");
const fs = require("fs");

// CREATE service
async function createService(req, res) {
    try {
        const { userId, name, price, desc } = req.body;

        let imageURL = "";
        let imageId = "";

        if (req.file) {
            const imagePath = req.file.path;

            const upload = await uploadImage(imagePath);
            imageURL = upload.secure_url;
            imageId = upload.public_id;

            fs.unlink(imagePath, err => {
                if (err) console.error("Temp file delete error:", err);
            });
        }

        const service = new Services({
            userId: req.user?._id || userId, // Handle userId from auth middleware if available
            name,
            price,
            desc,
            imageURL,
            imageId
        });

        await service.save();

        res.status(201).json({ success: true, message: "Service created successfully", data: service });

    } catch (error) {
        console.error("Error creating service:", error);
        res.status(500).json({ success: false, message: "Server error", error });
    }
}


// GET all services
async function getServices(req, res) {
    try {
        const services = await Services.find().populate("userId", "name email");
        res.status(200).json({ success: true, data: services });
    } catch (error) {
        console.error("Error fetching services:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


// GET service by ID
async function getServiceById(req, res) {
    const { id } = req.params;

    try {
        const service = await Services.findById(id).populate("userId", "name email");

        if (!service) {
            return res.status(404).json({ success: false, message: "Service not found" });
        }

        res.status(200).json({ success: true, data: service });

    } catch (error) {
        console.error("Error fetching service:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


// UPDATE service
async function updateService(req, res) {
    const { id } = req.params;
    const { name, price, desc } = req.body;

    try {
        const service = await Services.findById(id);
        if (!service) {
            return res.status(404).json({ success: false, message: "Service not found" });
        }

        let newImageURL = "";
        let newImageId = "";

        // If new image uploaded
        if (req.file) {
            const imagePath = req.file.path;

            // Delete old image from Cloudinary
            if (service.imageId) {
                await deleteImagefromCloudinary(service.imageId);
            }

            const upload = await uploadImage(imagePath);
            newImageURL = upload.secure_url;
            newImageId = upload.public_id;

            fs.unlink(imagePath, err => {
                if (err) console.error("Temp file delete error:", err);
            });
        }

        // Update fields
        service.name = name || service.name;
        service.price = price || service.price;
        service.desc = desc || service.desc;
        service.imageURL = newImageURL || service.imageURL;
        service.imageId = newImageId || service.imageId;

        await service.save();

        res.status(200).json({ success: true, message: "Service updated successfully", data: service });

    } catch (error) {
        console.error("Error updating service:", error);
        res.status(500).json({ success: false, message: "Server error", error });
    }
}


// DELETE service
async function deleteService(req, res) {
    const { id } = req.params;

    try {
        const service = await Services.findById(id);

        if (!service) {
            return res.status(404).json({ success: false, message: "Service not found" });
        }

        // Delete Cloudinary image
        if (service.imageId) {
            await deleteImagefromCloudinary(service.imageId);
        }

        await service.deleteOne();

        res.status(200).json({ success: true, message: "Service deleted successfully" });

    } catch (error) {
        console.error("Error deleting service:", error);
        res.status(500).json({ success: false, message: "Server error", error });
    }
}


module.exports = {
    createService,
    getServices,
    getServiceById,
    updateService,
    deleteService
};
