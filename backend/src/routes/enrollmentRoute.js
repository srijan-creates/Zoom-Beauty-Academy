const express = require("express");
const router = express.Router();
const enrollmentController = require("../controllers/enrollmentController");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

// User routes (protected)
router.post("/enroll", authMiddleware, enrollmentController.enrollInCourse);
router.get("/my-enrollments", authMiddleware, enrollmentController.getUserEnrollments);

// Admin routes (protected)
router.get("/all", authMiddleware, adminMiddleware, enrollmentController.getAllEnrollments);
router.patch("/:id/status", authMiddleware, adminMiddleware, enrollmentController.updateEnrollmentStatus);
router.delete("/:id", authMiddleware, adminMiddleware, enrollmentController.deleteEnrollment);

module.exports = router;
