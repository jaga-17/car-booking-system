const express = require("express");
const { bookSlot, getBookings } = require("../controllers/bookingController");
const router = express.Router();

router.post("/", bookSlot);
router.get("/", getBookings);

module.exports = router;
