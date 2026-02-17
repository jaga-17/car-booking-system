const mongoose = require("mongoose");
const Car = require("./models/Car");

const seedData = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/car_booking_system");
        console.log("MongoDB connected");

        await Car.deleteMany({});
        console.log("Cleared existing cars");

        const cars = [
            {
                name: "Maruti Swift",
                seats: 4,
                type: "Hatchback",
                image: "/cars/swift.png",
                price: "₹200/hr",
                pricePerHour: 200
            },
            {
                name: "Hyundai Creta",
                seats: 5,
                type: "SUV",
                image: "/cars/creta.png",
                price: "₹300/hr",
                pricePerHour: 300
            },
            {
                name: "Toyota Fortuner",
                seats: 7,
                type: "SUV",
                image: "/cars/fortuner.png",
                price: "₹600/hr",
                pricePerHour: 600
            },
            {
                name: "Honda City",
                seats: 5,
                type: "Sedan",
                image: "/cars/honda-city.png",
                price: "₹400/hr",
                pricePerHour: 400
            }
        ];

        try {
            await Car.insertMany(cars);
            console.log("Cars seeded successfully");
        } catch (insertError) {
            console.error("Insert Error:", insertError.message);
            if (insertError.writeErrors) {
                insertError.writeErrors.forEach(e => console.error(e.errmsg));
            }
        }

        process.exit(0);
    } catch (err) {
        console.error("Connection Error:", err);
        process.exit(1);
    }
};

seedData();
