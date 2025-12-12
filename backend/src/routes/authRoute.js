const express = require("express");
const { register, login, updateUser, verifyUser, resendVerification, getAllUsers, updateUserRole } = require("../controllers/authController");

const router = express.Router();


const { authMiddleware, adminMiddleware } = require("../middleware/auth");

router.post("/register", register);
router.post("/login", login);
router.get("/verify/:token", verifyUser);
router.post("/resend-verification", resendVerification);
router.patch("/me", updateUser)

// Admin Routes
router.get("/users", authMiddleware, adminMiddleware, getAllUsers);
router.put("/update-role/:id", authMiddleware, adminMiddleware, updateUserRole);

module.exports = router;