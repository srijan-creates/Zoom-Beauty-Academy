const express = require("express");
const router = express.Router();
const servicesController = require("../controllers/servicesController");
const upload = require("../utils/multer");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");

router.post("/create", upload.single("image"), authMiddleware, adminMiddleware, servicesController.createService);

router.get("/", servicesController.getServices);
router.get("/:id", servicesController.getServiceById);

router.put("/:id", upload.single("image"),  authMiddleware, adminMiddleware, servicesController.updateService);

router.delete("/:id",  authMiddleware, adminMiddleware, servicesController.deleteService);

module.exports = router;
