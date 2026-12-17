
import Room from "../models/room.model.js";
import Hotel from "../models/hotel.model.js";

// Add a new room
export const addRoom = async (req, res) => {
    try {
        const {
            roomType,
            hotel,
            pricePerNight,
            description,
            amenities,
            isAvailable,
        } = req.body;

        // Verify that the selected hotel belongs to the logged-in owner
        const selectedHotel = await Hotel.findOne({
            _id: hotel,
            owner: req.user.id,
        });

        if (!selectedHotel) {
            return res.status(403).json({
                message: "You are not authorized to add rooms to this hotel",
                success: false,
            });
        }

        // Get uploaded image filenames
        const images = req.files?.map((file) => file.filename) || [];

        // Check whether images were uploaded
        if (images.length === 0) {
            return res.status(400).json({
                message: "Please upload at least one room image",
                success: false,
            });
        }

        // Convert amenities into an array
        const roomAmenities = amenities
            ? Array.isArray(amenities)
                ? amenities
                : [amenities]
            : [];

        // Create a new room in the database
        const newRoom = await Room.create({
            roomType,
            hotel,
            rating: Number(selectedHotel.rating),
            pricePerNight,
            description,
            amenities: roomAmenities,
            isAvailable,
            images,
        });

        return res.status(201).json({
            message: "Room added successfully",
            success: true,
            room: newRoom,
        });
    } catch (error) {
        console.error("Add room error:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};


// Get all rooms registered by the logged-in owner
export const getOwnerRooms = async (req, res) => {
    try {
        const { id } = req.user;

        // Find hotels registered by the logged-in owner
        const ownerHotels = await Hotel.find({ owner: id }).select("_id");

        // Get the IDs of the owner's hotels
        const hotelIds = ownerHotels.map((hotel) => hotel._id);

        // Find rooms belonging only to the owner's hotels
        const rooms = await Room.find({
            hotel: { $in: hotelIds },
        }).populate({
            path: "hotel",
            select: "hotelName hotelAddress rating amenities owner",
        });

        return res.status(200).json({
            rooms,
            success: true,
        });
    } catch (error) {
        console.error("Get owner rooms error:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};


// Get all rooms (Public route)
export const getAllRooms = async (req, res) => {
    try {
        const rooms = await Room.find()
            .populate({
                path: "hotel",
                select: "hotelName hotelAddress rating amenities owner",
                populate: {
                    path: "owner",
                    select: "name email",
                },
            })
            .exec();

        // Send all retrieved rooms to the frontend
        return res.status(200).json({
            rooms,
            success: true,
        });
    } catch (error) {
        console.error("Get all rooms error:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};


// Delete a room (Owner only)
export const deleteRoom = async (req, res) => {
    try {
        const { roomId } = req.params;
        const { id } = req.user;

        // Find the room and populate its associated hotel
        const room = await Room.findById(roomId).populate({
            path: "hotel",
            select: "owner",
        });

        // Check whether the room exists
        if (!room) {
            return res.status(404).json({
                message: "Room not found",
                success: false,
            });
        }

        // Verify that the room belongs to a hotel owned by the logged-in owner
        if (!room.hotel || room.hotel.owner.toString() !== id.toString()) {
            return res.status(403).json({
                message: "You are not authorized to delete this room",
                success: false,
            });
        }

        // Delete the room from the database
        await room.deleteOne();

        return res.status(200).json({
            message: "Room deleted successfully",
            success: true,
        });
    } catch (error) {
        console.error("Delete room error:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
        });
    }
};
