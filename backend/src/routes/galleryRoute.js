const express = require("express");
const router = express.Router();
const galleryController = require("../controllers/galleryController");
const upload = require("../utils/multer");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

router.post("/create", upload.single("image"), authMiddleware, adminMiddleware, galleryController.createGalleryItem);

router.get("/", galleryController.getGallery);

router.delete("/:id", authMiddleware, adminMiddleware, galleryController.deleteGalleryItem);

module.exports = router;


