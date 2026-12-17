
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
    {
        hotel: {
            type: mongoose.Schema.Types.ObjectId, // Reference to the Hotel model
            ref: "Hotel",
            required: true,
        },

        rating: {
            type: Number,
            default: 0,
        },

        roomType: {
            type: String,
            required: true,
        },

        pricePerNight: {
            type: Number,
            required: true,
        },

        description: {
            type: String,
            required: true,
        },

        images: {
            type: [String],
            required: true,
        },

        amenities: {
            type: [String],
        },

        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const Room = mongoose.model("Room", roomSchema);

export default Room;
