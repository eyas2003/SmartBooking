const Service = require("../models/Service");
const Booking = require("../models/Booking");
const mongoose = require("mongoose");

const createService = async (req, res) => {
    try {
        const {
            name,
            description,
            category,
            price,
            duration,
            image
        } = req.body;

        if (
            !name ||
            !description ||
            !category ||
            price == null ||
            duration == null
        ) {
            return res.status(400).json({
                message: "All required fields must be provided"
            });
        }

        if (
            typeof price !== "number" ||
            !Number.isFinite(price) ||
            price < 0
        ) {
            return res.status(400).json({
                message: "Price must be a valid positive number or zero"
            });
        }

        if (
            !Number.isInteger(duration) ||
            duration < 1 ||
            duration > 1440
        ) {
            return res.status(400).json({
                message: "Duration must be between 1 and 1440 minutes"
            });
        }

        const service = await Service.create({
            name,
            description,
            category,
            price,
            duration,
            image
        });

        res.status(201).json({
            message: "Service created successfully",
            service
        });

    } catch (error) {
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

const getServices = async (req, res) => {
    try {
        const services = await Service.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: services.length,
            services
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid service ID"
            });
        }

        const service = await Service.findById(id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({ service });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

const updateService = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid service ID"
            });
        }

        const allowedFields = [
            "name",
            "description",
            "category",
            "price",
            "duration",
            "image",
            "isActive"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (
            updates.price !== undefined &&
            (
                typeof updates.price !== "number" ||
                !Number.isFinite(updates.price) ||
                updates.price < 0
            )
        ) {
            return res.status(400).json({
                message: "Price must be a valid positive number or zero"
            });
        }

        if (
            updates.duration !== undefined &&
            (
                !Number.isInteger(updates.duration) ||
                updates.duration < 1 ||
                updates.duration > 1440
            )
        ) {
            return res.status(400).json({
                message: "Duration must be between 1 and 1440 minutes"
            });
        }

        if (
            updates.isActive !== undefined &&
            typeof updates.isActive !== "boolean"
        ) {
            return res.status(400).json({
                message: "isActive must be true or false"
            });
        }

        const service = await Service.findByIdAndUpdate(
            id,
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            message: "Service updated successfully",
            service
        });

    } catch (error) {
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

const deleteService = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid service ID"
            });
        }

        const service = await Service.findById(id);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        const hasBookings = await Booking.exists({
            service: id
        });

        if (hasBookings) {
            return res.status(409).json({
                message: "Cannot delete a service with bookings. Deactivate it instead."
            });
        }

        await Service.findByIdAndDelete(id);

        res.status(200).json({
            message: "Service deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
};

module.exports = {
    createService,
    getServices,
    getServiceById,
    updateService,
    deleteService
};