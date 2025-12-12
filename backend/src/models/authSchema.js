const mongoose = require("mongoose");


const authSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        unique: true
    },

    password: {
        type: String,
        required: true,
        minlength: 6,
    },

    phone: {
        type: String,
        required: true,
        trim: true,
    },

    isVerified: {
        type: Boolean,
        default: false,
    },

    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user",
    },

}, { timestamps: true });

module.exports = mongoose.model("User", authSchema);