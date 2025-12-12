const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },

    phone: {
        type: String,
        required: true,
        trim: true,
    },

    bookDate: {
        type: Date,
        required: true,
    },

    bookTime: {
        type: String,   
        required: true,
    },

    numberOfPeople: {
        type: Number,
        default: 1,
    },

    message: {
        type: String,
        trim: true,
    }

}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
