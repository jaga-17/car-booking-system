const mongoose = require("mongoose");
const Car = require("./models/Car");

const seedDebug = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/carBooking");
        console.log("Connected");

        const car = new Car({
            name: "Test Car",
            seats: 4,
            type: "Test",
            image: "/test.png",
            price: "$10/hr",
            pricePerHour: 10
        });

        const res = await car.save();
        console.log("Saved:", res);

        process.exit(0);
    } catch (err) {
        console.error("Error:", err);
        process.exit(1);
    }
};

seedDebug();
