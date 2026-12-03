const Booking = require("../models/Booking");
const Service = require("../models/Service");
const mongoose = require("mongoose");

const createBooking = async (req, res) => {
    try {
        const { service, date, time, notes } = req.body;

        if (!service || !date || !time) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(service)) {
            return res.status(400).json({
                message: "Invalid service ID"
            });
        }

        const selectedService = await Service.findById(service);

        if (!selectedService || !selectedService.isActive) {
            return res.status(404).json({
                message: "Service is not available"
            });
        }

        if (
            typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            typeof time !== "string" ||
            !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)
        ) {
            return res.status(400).json({
                message: "Invalid date or time format"
            });
        }

        const bookingDate = new Date(`${date}T00:00:00.000Z`);
        const appointment = new Date(`${date}T${time}:00+03:00`);

        if (
            isNaN(bookingDate.getTime()) ||
            bookingDate.toISOString().slice(0, 10) !== date ||
            isNaN(appointment.getTime())
        ) {
            return res.status(400).json({
                message: "Invalid appointment date"
            });
        }

        if (appointment <= new Date()) {
            return res.status(400).json({
                message: "Cannot book a past appointment"
            });
        }

        const [hours, minutes] = time.split(":").map(Number);

        const newStart = hours * 60 + minutes;
        const newEnd = newStart + selectedService.duration;

        if (newEnd > 1440) {
            return res.status(400).json({
                message: "Appointment cannot extend to the next day"
            });
        }

        const existingBookings = await Booking.find({
            service,
            date: bookingDate,
            status: {
                $in: ["pending", "confirmed"]
            }
        });

        for (const existingBooking of existingBookings) {

            const [oldHours, oldMinutes] =
                existingBooking.time.split(":").map(Number);

            const oldStart = oldHours * 60 + oldMinutes;
            const oldEnd = oldStart + existingBooking.duration;

            if (newStart < oldEnd && oldStart < newEnd) {
                return res.status(409).json({
                    message: "This appointment overlaps with another booking"
                });
            }
        }

        const booking = await Booking.create({
            user: req.user._id,
            service,
            date: bookingDate,
            time,
            duration: selectedService.duration,
            notes
        });

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "This appointment is already booked"
            });
        }

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.user._id
        })
            .populate("service")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("user", "name email")
            .populate("service")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: bookings.length,
            bookings
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const cancelBooking = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findOneAndUpdate(
            {
                _id: id,
                user: req.user._id,
                status: {
                    $in: ["pending", "confirmed"]
                }
            },
            {
                status: "cancelled"
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!booking) {
            return res.status(404).json({
                message: "No cancellable booking found"
            });
        }

        res.status(200).json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const updateBookingStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        if (!["confirmed", "rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid booking status"
            });
        }

        const booking = await Booking.findOneAndUpdate(
            {
                _id: id,
                status: "pending"
            },
            {
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Pending booking not found"
            });
        }

        res.status(200).json({
            message: "Booking status updated successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        const booking = await Booking.findByIdAndDelete(id);

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.status(200).json({
            message: "Booking deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    createBooking,
    getMyBookings,
    getBookings,
    cancelBooking,
    updateBookingStatus,
    deleteBooking
};