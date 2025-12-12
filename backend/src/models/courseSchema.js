const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true,
    },

    price: {
        type: Number,
        required: true,
    },

    numberOfSessions: {
        type: String,
        required: true,
        trim: true,
    },

    period: {
        type: String,
        required: true,
        trim: true,
    },

    imageURL: {
        type: String,
        default: ""
    },

    imageId: {
        type: String,
        default: ""
    }

}, { timestamps: true });

module.exports = mongoose.model("Course", courseSchema);
