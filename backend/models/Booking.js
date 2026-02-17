const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
    carId: { type: mongoose.Schema.Types.ObjectId, ref: "Car" },
    userName: String,
    startTime: Date,
    endTime: Date
});

module.exports = mongoose.model("Booking", BookingSchema);
