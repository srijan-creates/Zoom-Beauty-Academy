const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");
const upload = require("../utils/multer");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

router.post(
    "/create",
    upload.single("image"),
    authMiddleware,
    adminMiddleware,
    courseController.createCourse
);

router.get("/", courseController.getCourses);

router.get("/:id", courseController.getCourseById);

router.put(
    "/:id",
    upload.single("image"),
    authMiddleware,
    adminMiddleware,
    courseController.updateCourse
);

router.delete(
    "/:id",
    authMiddleware,
    adminMiddleware,
    courseController.deleteCourse
);

module.exports = router;
