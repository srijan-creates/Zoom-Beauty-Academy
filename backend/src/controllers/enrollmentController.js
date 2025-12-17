const Enrollment = require("../models/enrollmentSchema");
const Course = require("../models/courseSchema");
const User = require("../models/authSchema");

// ENROLL IN COURSE
async function enrollInCourse(req, res) {
    try {
        const { courseId } = req.body;
        const userId = req.user.id; // From auth middleware

        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: "Course ID is required"
            });
        }

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course not found"
            });
        }

        // Check if user exists
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({ userId, courseId });
        if (existingEnrollment) {
            return res.status(400).json({
                success: false,
                message: "You are already enrolled in this course"
            });
        }

        // Create enrollment
        const enrollment = new Enrollment({
            userId,
            courseId
        });

        try {
            await enrollment.save();
        } catch (saveError) {
            // Handle MongoDB duplicate key error
            if (saveError.code === 11000) {
                return res.status(400).json({
                    success: false,
                    message: "You are already enrolled in this course"
                });
            }
            throw saveError;
        }

        res.status(201).json({
            success: true,
            message: "Successfully enrolled in the course",
            data: enrollment
        });

    } catch (error) {
        console.error("Error enrolling in course:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
}

// GET USER'S ENROLLMENTS
async function getUserEnrollments(req, res) {
    try {
        const userId = req.user.id;

        const enrollments = await Enrollment.find({ userId })
            .populate("courseId", "title price numberOfSessions period imageURL")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            data: enrollments
        });

    } catch (error) {
        console.error("Error fetching user enrollments:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}

// GET ALL ENROLLMENTS (Admin) - WITH PAGINATION
async function getAllEnrollments(req, res) {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const enrollments = await Enrollment.find()
            .populate("userId", "name email phone")
            .populate("courseId", "title price")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Enrollment.countDocuments();

        res.status(200).json({
            success: true,
            data: enrollments,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit)
            }
        });

    } catch (error) {
        console.error("Error fetching all enrollments:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}

// UPDATE ENROLLMENT STATUS (Admin)
async function updateEnrollmentStatus(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!["enrolled", "completed", "cancelled"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Must be: enrolled, completed, or cancelled"
            });
        }

        const enrollment = await Enrollment.findById(id);
        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        enrollment.status = status;
        await enrollment.save();

        res.status(200).json({
            success: true,
            message: "Enrollment status updated successfully",
            data: enrollment
        });

    } catch (error) {
        console.error("Error updating enrollment status:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}

// DELETE ENROLLMENT (Admin)
async function deleteEnrollment(req, res) {
    try {
        const { id } = req.params;

        const enrollment = await Enrollment.findById(id);
        if (!enrollment) {
            return res.status(404).json({
                success: false,
                message: "Enrollment not found"
            });
        }

        await enrollment.deleteOne();

        res.status(200).json({
            success: true,
            message: "Enrollment deleted successfully"
        });

    } catch (error) {
        console.error("Error deleting enrollment:", error);
        res.status(500).json({
            success: false,
            message: "Server error"
        });
    }
}

module.exports = {
    enrollInCourse,
    getUserEnrollments,
    getAllEnrollments,
    updateEnrollmentStatus,
    deleteEnrollment
};
