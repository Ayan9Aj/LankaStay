
// import Booking from "../models/booking.model.js";
// import Room from "../models/room.model.js";
// import Hotel from "../models/hotel.model.js";

// // Function to check room availability
// export const checkAvailability = async ({
//     room,
//     checkInDate,
//     checkOutDate,
// }) => {
//     try {
//         const bookings = await Booking.find({
//             room,
//             checkIn: { $lte: checkOutDate },
//             checkOut: { $gte: checkInDate },
//             status: { $ne: "cancelled" },
//         });

//         return bookings.length === 0;
//     } catch (error) {
//         console.error("Availability check error:", error);
//         throw error;
//     }
// };

// // API to check room availability
// // POST /api/bookings/check-availability
// export const checkRoomAvailability = async (req, res) => {
//     try {
//         const { room, checkInDate, checkOutDate } = req.body;

//         if (!room || !checkInDate || !checkOutDate) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Room and booking dates are required",
//             });
//         }

//         const isAvailable = await checkAvailability({
//             room,
//             checkInDate,
//             checkOutDate,
//         });

//         return res.json({
//             success: true,
//             isAvailable,
//         });
//     } catch (error) {
//         console.error("Room availability error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//         });
//     }
// };

// // API to book a room
// // POST /api/bookings/book
// export const bookRoom = async (req, res) => {
//     try {
//         const { id } = req.user;

//         const {
//             room,
//             checkInDate,
//             checkOutDate,
//             persons,
//             paymentMethod,
//         } = req.body;

//         if (!room || !checkInDate || !checkOutDate || !persons) {
//             return res.status(400).json({
//                 success: false,
//                 message: "All required booking fields must be provided",
//             });
//         }

//         const checkIn = new Date(checkInDate);
//         const checkOut = new Date(checkOutDate);

//         if (
//             isNaN(checkIn.getTime()) ||
//             isNaN(checkOut.getTime()) ||
//             checkOut <= checkIn
//         ) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please provide valid check-in and check-out dates",
//             });
//         }

//         if (!Number.isInteger(Number(persons)) || Number(persons) < 1) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Please provide a valid number of guests",
//             });
//         }

//         // Check room availability
//         const isAvailable = await checkAvailability({
//             room,
//             checkInDate: checkIn,
//             checkOutDate: checkOut,
//         });

//         if (!isAvailable) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Room is not available",
//             });
//         }

//         // Find room and its hotel
//         const roomData = await Room.findById(room).populate("hotel");

//         if (!roomData || !roomData.hotel) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Room or associated hotel not found",
//             });
//         }

//         // Calculate total price
//         const timeDiff = checkOut.getTime() - checkIn.getTime();
//         const nights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
//         const totalPrice = roomData.pricePerNight * nights;

//         // Create booking
//         const booking = await Booking.create({
//             user: id,
//             room,
//             hotel: roomData.hotel._id,
//             checkIn,
//             checkOut,
//             persons: Number(persons),
//             totalPrice,
//             paymentMethod: paymentMethod || "Pay At Hotel",
//         });

//         return res.status(201).json({
//             success: true,
//             message: "Room booked successfully",
//             booking,
//         });
//     } catch (error) {
//         console.error("Booking error:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//         });
//     }
// };

// // API to get all bookings of a user
// // GET /api/bookings/user-bookings
// export const getUserBookings = async (req, res) => {
//     try {
//         const { id } = req.user;

//         const bookings = await Booking.find({ user: id })
//             .populate("room")
//             .populate("hotel")
//             .sort({ createdAt: -1 });

//         return res.json({
//             success: true,
//             bookings,
//         });
//     } catch (error) {
//         console.error("Error fetching user bookings:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//         });
//     }
// };

// // API to get all bookings for hotels owned by the logged-in owner
// // GET /api/bookings/hotel
// export const getHotelBookings = async (req, res) => {
//     try {
//         const { id } = req.user;

//         // Find hotels belonging to this owner
//         const hotels = await Hotel.find({ owner: id });

//         // Extract hotel IDs
//         const hotelIds = hotels.map((hotel) => hotel._id);

//         // Find bookings for those hotels
//         const bookings = await Booking.find({
//             hotel: { $in: hotelIds },
//         })
//             .populate("room")
//             .populate("user", "name email")
//             .populate("hotel")
//             .sort({ createdAt: -1 });

//         return res.json({
//             success: true,
//             bookings,
//         });
//     } catch (error) {
//         console.error("Error fetching hotel bookings:", error);

//         return res.status(500).json({
//             success: false,
//             message: "Internal server error",
//         });
//     }
// };
