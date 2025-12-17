// controllers/authController.js

const Auth = require("../models/authSchema");
const bcrypt = require("bcrypt");
const { generateJWT, verifyJWT } = require("../utils/generateToken");
const { verificationMail } = require("../utils/sendEmail");

// ==================== REGISTER ====================
async function register(req, res) {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields (name, email, password, phone) are required",
      });
    }

    const existingUser = await Auth.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already registered with this email"
      });
    }

    // Strong password validation
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters and contain uppercase, lowercase, number, and special character (@$!%*?&)",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const newUser = new Auth({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      phone,
      role: 'user',
      isVerified: false,
    });

    await newUser.save();

    const token = await generateJWT({ email });

    await verificationMail(newUser.email, token);

    return res.status(201).json({
      success: true,
      message: "Registration successful! Please check your email to verify your account.",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        isVerified: newUser.isVerified,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error during registration",
      error: error.message,
    });
  }
}


// ==================== VERIFY USER ====================
async function verifyUser(req, res) {
  try {
    const { token } = req.params;

    // Verify the JWT token
    const decoded = verifyJWT(token);

    if (!decoded || !decoded.email) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired verification token",
      });
    }

    const user = await Auth.findOne({ email: decoded.email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isVerified) {
      return res.status(200).json({
        success: true,
        message: "Email already verified. Please login.",
      });
    }

    user.isVerified = true;
    await user.save();

    const loginToken = await generateJWT({ id: user._id, email: user.email, role: user.role });

    return res.status(200).json({
      success: true,
      message: "Email verified successfully!",
      token: loginToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: true,
      },
    });
  } catch (error) {
    console.error("Verify error:", error);
    return res.status(500).json({ success: false, message: "Verification failed" });
  }
}

// ==================== LOGIN ====================
async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const user = await Auth.findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    const token = generateJWT({ id: user._id, email: user.email, role: user.role });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, message: "Login failed" });
  }
}

// ==================== UPDATE USER (Protected) ====================
async function updateUser(req, res) {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    const decoded = verifyJWT(token);
    if (!decoded || !decoded.id) {
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }

    const userId = decoded.id;
    const { name, phone, password, newEmail } = req.body;

    const user = await Auth.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Prevent email change without re-verification (recommended)
    if (newEmail && newEmail.toLowerCase() !== user.email) {
      const emailExists = await Auth.findOne({ email: newEmail.toLowerCase() });
      if (emailExists) {
        return res.status(400).json({
          success: false,
          message: "This email is already taken",
        });
      }

      // Mark as unverified + send new verification email
      const newVerificationToken = crypto.randomBytes(32).toString("hex");
      user.email = newEmail.toLowerCase();
      user.isVerified = false;
      user.verificationToken = newVerificationToken;
      user.verificationTokenExpires = Date.now() + 24 * 60 * 60 * 1000;

      await verificationMail(user.email, newVerificationToken);
    }

    // Update allowed fields
    if (name) user.name = name.trim();
    if (phone) user.phone = phone.trim();

    if (password) {
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Password must be at least 6 characters",
        });
      }
      user.password = await bcrypt.hash(password, 12);
    }

    await user.save();

    // Generate new token (important after email/password change)
    const newToken = generateJWT({ id: user._id, email: user.email, role: user.role });

    return res.status(200).json({
      success: true,
      message: newEmail
        ? "Profile updated! Please verify your new email."
        : "Profile updated successfully",
      token: newToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    console.error("Update user error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update profile",
      error: error.message,
    });
  }
}

// ==================== RESEND VERIFICATION (Optional) ====================
async function resendVerification(req, res) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: "Email is required" });

    const user = await Auth.findOne({ email: email.toLowerCase() });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (user.isVerified) return res.status(400).json({ success: false, message: "Email already verified" });

    const token = crypto.randomBytes(32).toString("hex");
    user.verificationToken = token;
    user.verificationTokenExpires = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    await verificationMail(user.email, token);

    return res.status(200).json({ success: true, message: "Verification email sent!" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to send email" });
  }
}

// ==================== GET ALL USERS (Admin) ====================
async function getAllUsers(req, res) {
  try {
    const users = await Auth.find().select("-password");
    res.status(200).json({ success: true, data: users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

// ==================== UPDATE USER ROLE (Admin) ====================
async function updateUserRole(req, res) {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!["user", "admin"].includes(role)) {
      return res.status(400).json({ success: false, message: "Invalid role" });
    }

    const user = await Auth.findById(id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.role = role;
    await user.save();

    res.status(200).json({ success: true, message: `User role updated to ${role}`, data: user });
  } catch (error) {
    console.error("Error updating user role:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
}

module.exports = {
  register,
  login,
  verifyUser,
  updateUser,
  resendVerification,
  getAllUsers,
  updateUserRole
};