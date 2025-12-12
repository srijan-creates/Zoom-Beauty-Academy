const Booking = require("../models/bookingSchema");

// CREATE BOOKING
async function createBooking(req, res) {
    try {
        const { name, email, phone, bookDate, bookTime, numberOfPeople, message } = req.body;

        if (!name || !email || !phone || !bookDate || !bookTime) {
            return res.status(400).json({
                success: false,
                message: "Name, email, phone, date, and time are required"
            });
        }

        const newBooking = new Booking({
            name,
            email,
            phone,
            bookDate,
            bookTime,
            numberOfPeople,
            message
        });

        await newBooking.save();

        res.status(201).json({
            success: true,
            message: "Booking created successfully",
            data: newBooking
        });
    } catch (error) {
        console.error("Error creating booking:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
            error
        });
    }
}


// GET ALL BOOKINGS
async function getAllBookings(req, res) {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: bookings });
    } catch (error) {
        console.error("Error fetching bookings:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


// GET SINGLE BOOKING
async function getBookingById(req, res) {
    const { id } = req.params;
    try {
        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        res.status(200).json({ success: true, data: booking });
    } catch (error) {
        console.error("Error fetching booking:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


// DELETE BOOKING
async function deleteBooking(req, res) {
    const { id } = req.params;
    try {
        const booking = await Booking.findById(id);
        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        await booking.deleteOne();

        res.status(200).json({ success: true, message: "Booking deleted successfully" });

    } catch (error) {
        console.error("Error deleting booking:", error);
        res.status(500).json({ success: false, message: "Server error" });
    }
}


module.exports = {
    createBooking,
    getAllBookings,
    getBookingById,
    deleteBooking
};
