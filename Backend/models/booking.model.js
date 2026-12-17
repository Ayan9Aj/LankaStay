import mongoose from "mongoose";

// Define the structure and validation rules for booking documents
const bookingSchema = new mongoose.Schema(
    {
        // Reference to the user who made the booking
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        // Reference to the hotel associated with the booking
        hotel: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Hotel",
            required: true,
        },

        // Reference to the booked room
        room: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Room",
            required: true,
        },

        // Store the guest's check-in and check-out dates
        checkInDate: {
            type: Date,
            required: true,
        },

        checkOutDate: {
            type: Date,
            required: true,
        },

        // Number of guests included in the booking
        persons: {
            type: Number,
            required: true,
        },

        // Booking status: confirmed, pending, or cancelled
        // New bookings are pending by default
        status: {
            type: String,
            enum: ["confirmed", "pending", "cancelled"],
            default: "pending",
        },

        // Total booking amount calculated from room price and number of nights
        totalPrice: {
            type: Number,
            required: true,
        },

        // Payment method selected by the customer
        paymentMethod: {
            type: String,
            default: "Pay At Hotel",
            required: true,
        },

        // Indicates whether the booking payment has been completed
        isPaid: {
            type: Boolean,
            default: false,
        },
    },
    {
        // Automatically create createdAt and updatedAt timestamps
        timestamps: true,
    }
);

// Create the Booking model using the booking schema
const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;