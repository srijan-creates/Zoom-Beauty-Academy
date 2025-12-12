const Course = require("../models/courseSchema");

const { uploadImage, deleteImagefromCloudinary } = require("../utils/uploadImage");
const fs = require("fs");
const log = require("../utils/debugLogger");

// CREATE COURSE
async function createCourse(req, res) {
    try {
        log("createCourse called", { body: req.body, file: req.file });

        const { title, price, numberOfSessions, period } = req.body;

        if (!title || !price || !numberOfSessions || !period) {
            log("Validation failed", req.body);
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        let imageURL = "";
        let imageId = "";

        if (req.file) {
            log("File detected, attempting upload", req.file.path);
            const imagePath = req.file.path;
            const upload = await uploadImage(imagePath);
            log("Upload success", upload);
            imageURL = upload.secure_url;
            imageId = upload.public_id;

            fs.unlink(imagePath, err => {
                if (err) console.error("Temp file delete error:", err);
            });
        }

        const newCourse = new Course({
            title,
            price,
            numberOfSessions,
            period,
            imageURL,
            imageId
        });

        await newCourse.save();
        log("Course saved", newCourse);

        res.status(201).json({
            success: true,
            message: "Course created successfully",
            data: newCourse
        });

    } catch (error) {
        console.error("Error creating course:", error);
        log("Error creating course", error);
        res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
}



// GET ALL COURSES
async function getCourses(req, res) {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: courses });
    } catch (error) {
        console.error("Error fetching courses:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}



// GET SINGLE COURSE
async function getCourseById(req, res) {
    const { id } = req.params;

    try {
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        res.status(200).json({
            success: true,
            data: course
        });

    } catch (error) {
        console.error("Error fetching course:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}



// UPDATE COURSE
async function updateCourse(req, res) {
    const { id } = req.params;
    const { title, price, numberOfSessions, period } = req.body;

    try {
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        let newImageURL = "";
        let newImageId = "";

        if (req.file) {
            const imagePath = req.file.path;

            if (course.imageId) {
                await deleteImagefromCloudinary(course.imageId);
            }

            const upload = await uploadImage(imagePath);
            newImageURL = upload.secure_url;
            newImageId = upload.public_id;

            fs.unlink(imagePath, err => {
                if (err) console.error("Temp file delete error:", err);
            });
        }

        course.title = title || course.title;
        course.price = price || course.price;
        course.numberOfSessions = numberOfSessions || course.numberOfSessions;
        course.period = period || course.period;
        course.imageURL = newImageURL || course.imageURL;
        course.imageId = newImageId || course.imageId;


        await course.save();

        res.status(200).json({
            success: true,
            message: "Course updated successfully",
            data: course
        });

    } catch (error) {
        console.error("Error updating course:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}



// DELETE COURSE
async function deleteCourse(req, res) {
    const { id } = req.params;

    try {
        const course = await Course.findById(id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        await course.deleteOne();

        res.status(200).json({
            success: true,
            message: "Course deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting course:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


module.exports = {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse
};
