const express = require("express");

const {
    createBooking,
    getMyBookings,
    getBookings,
    cancelBooking,
    updateBookingStatus,
    deleteBooking
} = require("../controllers/bookingController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createBooking);

router.get("/my-bookings", protect, getMyBookings);

router.get("/", protect, adminOnly, getBookings);

router.patch("/:id/cancel", protect, cancelBooking);

router.patch("/:id/status", protect, adminOnly, updateBookingStatus);

router.delete("/:id", protect, adminOnly, deleteBooking);

module.exports = router;