const Booking = require("../models/Booking");

exports.allBookings = async (req, res) => {
    const data = await Booking.find().populate("carId");
    res.json(data);
};
