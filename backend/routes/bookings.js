
// Stage 2: Bookings API

const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// Get all bookings
router.get("/", (req, res) => {
  const bookings = readData("bookings.json");
  res.json(bookings);
});

// Create a new booking
router.post("/", (req, res) => {
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body;

  // Check required fields
  if (!roomId || !clubName || !date || !startTime || !endTime) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  const bookings = readData("bookings.json");

  const newBooking = {
    id: Date.now().toString(),
    roomId: roomId,
    clubName: clubName,
    date: date,
    startTime: startTime,
    endTime: endTime,
    purpose: purpose || ""
  };

  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  res.status(201).json(newBooking);
});

// Cancel a booking
router.delete("/:id", (req, res) => {
  const bookings = readData("bookings.json");

  const updatedBookings = bookings.filter(
    booking => booking.id !== req.params.id
  );

  if (updatedBookings.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  writeData("bookings.json", updatedBookings);

  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;
