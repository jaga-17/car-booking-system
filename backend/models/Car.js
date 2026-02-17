const mongoose = require("mongoose");

const CarSchema = new mongoose.Schema({
    name: String,
    type: String,
    image: String,
    pricePerHour: Number,
    seats: Number,
    price: String
});

module.exports = mongoose.model("Car", CarSchema);
