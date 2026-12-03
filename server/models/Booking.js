const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        service: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Service",
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        time: {
            type: String,
            required: true,
            match: /^([01]\d|2[0-3]):[0-5]\d$/
        },

        duration: {
            type: Number,
            required: true,
            min: 1,
            max: 1440,
            validate: Number.isInteger
        },

        status: {
            type: String,
            enum: [
                "pending",
                "confirmed",
                "cancelled",
                "rejected"
            ],
            default: "pending"
        },

        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

bookingSchema.index(
    {
        service: 1,
        date: 1,
        time: 1
    },
    {
        unique: true,
        partialFilterExpression: {
            status: {
                $in: ["pending", "confirmed"]
            }
        }
    }
);

module.exports = mongoose.model("Booking", bookingSchema);