const jwt = require("jsonwebtoken");
const Auth = require("../models/authSchema");

const JWT_KEY = process.env.JWT_SECRET_KEY;


async function authMiddleware(req, res, next) {
    try {
        let token = req.headers.authorization;

        if (!token || !token.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        token = token.split(" ")[1];

        const decoded = jwt.verify(token, JWT_KEY);

        const user = await Auth.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid token: user not found"
            });
        }

        // Check if user email is verified
        if (!user.isVerified) {
            return res.status(403).json({
                success: false,
                message: "Please verify your email before accessing this resource. Check your inbox for the verification link."
            });
        }

        req.user = user;
        next();

    } catch (error) {
        console.error("JWT Auth Error:", error);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
}


// ADMIN-ONLY MIDDLEWARE (Optional)
function adminMiddleware(req, res, next) {
    if (!req.user || req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Forbidden: Admin access required"
        });
    }
    next();
}


module.exports = {
    authMiddleware,
    adminMiddleware
};
