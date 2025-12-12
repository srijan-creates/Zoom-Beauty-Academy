const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    imageId: {
        type: String,
        required: true,
    },
    imageUrl: {
        type: String,
        required: true,
    },
    imageAlt: {
        type: String,
        trim: true,
    },
}, { timestamps: true });


module.exports = mongoose.model("Gallery", gallerySchema);