const mongoose = require("mongoose");

const servicesSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },

    name: {
        type: String,
        required: true,
        trim: true,
    },

    imageURL: String,   
    imageId: String,    

    price: {
        type: Number,
        required: true,
    },

    desc: {
        type: String,
        required: true,
        trim: true,
    },

}, { timestamps: true });

module.exports = mongoose.model("Services", servicesSchema);
