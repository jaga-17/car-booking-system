const express = require("express");
const { allBookings } = require("../controllers/adminController");
const router = express.Router();

router.get("/", allBookings);

module.exports = router;
