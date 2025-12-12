const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");
const upload = require("../utils/multer"); 
const {adminMiddleware, authMiddleware} = require("../middleware/auth")

router.post("/create", authMiddleware, adminMiddleware, upload.single("image"), blogController.createBlogPost);
router.put("/:id", authMiddleware, adminMiddleware, upload.single("image"), blogController.updateBlogPost);
router.delete("/:id", authMiddleware, adminMiddleware, blogController.deleteBlogPost)

router.get("/", blogController.getAllBlogPosts);
router.get("/:id", blogController.getBlogPostById);

module.exports = router;
