const Booking = require("../models/Booking");

exports.bookSlot = async (req, res) => {
    try {
        const { carId, userName, startTime, endTime } = req.body;

        const start = new Date(startTime);
        const end = new Date(endTime);

        if (start >= end) {
            return res.status(400).json({ success: false, msg: "Start time must be before end time" });
        }

        // Check for overlaps
        // Overlap if (NewStart < ExistingEnd) and (NewEnd > ExistingStart)
        const conflict = await Booking.findOne({
            carId,
            $or: [
                {
                    startTime: { $lt: end },
                    endTime: { $gt: start }
                }
            ]
        });

        if (conflict) {
            return res.status(409).json({ success: false, msg: "Slot is already booked!" });
        }

        const newBooking = new Booking({
            carId,
            userName,
            startTime: start,
            endTime: end
        });

        await newBooking.save();
        res.status(201).json({ success: true, msg: "Booking successful", newBooking });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, msg: "Server Error" });
    }
};

exports.getBookings = async (req, res) => {
    try {
        const { carId, date } = req.query;
        let query = {};

        if (carId) query.carId = carId;

        // If date is provided (YYYY-MM-DD), filter for that day
        if (date) {
            const dayStart = new Date(date);
            dayStart.setHours(0, 0, 0, 0);

            const dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);

            query.startTime = { $gte: dayStart, $lte: dayEnd };
        }

        const bookings = await Booking.find(query).populate("carId");
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ success: false, msg: "Server Error" });
    }
};
