
import mongoose from "mongoose";
import Booking from "../models/booking.model.js";
import Room from "../models/room.model.js";
import Hotel from "../models/hotel.model.js";
import User from "../models/user.model.js";
import transporter from "../config/nodemailer.js";

// Check whether a room is available for the selected dates
export const checkAvailability = async ({
  room,
  checkInDate,
  checkOutDate,
}) => {
  try {
    const bookings = await Booking.find({
      room,
      checkInDate: { $lt: checkOutDate },
      checkOutDate: { $gt: checkInDate },
      status: { $ne: "cancelled" },
    });

    return bookings.length === 0;
  } catch (error) {
    console.error("Availability check error:", error);
    throw error;
  }
};

// API to check room availability
// POST /api/bookings/check-availability
export const checkRoomAvailability = async (req, res) => {
  try {
    const { room, checkInDate, checkOutDate } = req.body;

    if (!room || !checkInDate || !checkOutDate) {
      return res.status(400).json({
        success: false,
        message: "Room and booking dates are required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(room)) {
      return res.status(400).json({
        success: false,
        message: "Invalid room ID",
      });
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (
      isNaN(checkIn.getTime()) ||
      isNaN(checkOut.getTime()) ||
      checkOut <= checkIn
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid check-in and check-out dates",
      });
    }

    const roomData = await Room.findById(room);

    if (!roomData) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    if (roomData.isAvailable === false) {
      return res.json({
        success: true,
        isAvailable: false,
      });
    }

    const isAvailable = await checkAvailability({
      room,
      checkInDate: checkIn,
      checkOutDate: checkOut,
    });

    return res.json({
      success: true,
      isAvailable,
    });
  } catch (error) {
    console.error("Room availability error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// API to book a room
// POST /api/bookings/book
export const bookRoom = async (req, res) => {
  try {
    const { id } = req.user;

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const {
      room,
      checkInDate: requestedCheckInDate,
      checkOutDate: requestedCheckOutDate,
      checkIn,
      checkOut,
      persons,
      paymentMethod,
    } = req.body;

    const bookingCheckIn = requestedCheckInDate || checkIn;
    const bookingCheckOut = requestedCheckOutDate || checkOut;

    if (!room || !bookingCheckIn || !bookingCheckOut || !persons) {
      return res.status(400).json({
        success: false,
        message: "All required booking fields must be provided",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(room)) {
      return res.status(400).json({
        success: false,
        message: "Invalid room ID",
      });
    }

    const checkInDate = new Date(bookingCheckIn);
    const checkOutDate = new Date(bookingCheckOut);

    if (
      isNaN(checkInDate.getTime()) ||
      isNaN(checkOutDate.getTime()) ||
      checkOutDate <= checkInDate
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid check-in and check-out dates",
      });
    }

    const guestCount = Number(persons);

    if (!Number.isInteger(guestCount) || guestCount < 1) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid number of guests",
      });
    }

    const roomData = await Room.findById(room).populate("hotel");

    if (!roomData || !roomData.hotel) {
      return res.status(404).json({
        success: false,
        message: "Room or associated hotel not found",
      });
    }

    if (roomData.isAvailable === false) {
      return res.status(400).json({
        success: false,
        message: "This room is currently unavailable",
      });
    }

    const isAvailable = await checkAvailability({
      room,
      checkInDate,
      checkOutDate,
    });

    if (!isAvailable) {
      return res.status(400).json({
        success: false,
        message: "Room is not available",
      });
    }

    // Calculate the number of nights
    const timeDiff = checkOutDate.getTime() - checkInDate.getTime();
    const nights = Math.ceil(timeDiff / (1000 * 3600 * 24));

    // Price per person per night
    const totalPrice = roomData.pricePerNight * nights * guestCount;

    // Save booking in MongoDB
    const booking = await Booking.create({
      user: id,
      room,
      hotel: roomData.hotel._id,
      checkInDate,
      checkOutDate,
      persons: guestCount,
      totalPrice,
      paymentMethod: paymentMethod || "Pay At Hotel",
    });

    // Send booking confirmation email separately.
    // Email failure must not undo an already-created booking.
    try {
      const mailOptions = {
        from: process.env.SENDER_EMAIL,
        to: user.email,
        subject: "LankaStay - Booking Confirmation",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px;">
            <h2 style="color: #2563eb;">Booking Confirmed!</h2>

            <p>Dear ${user.name || "Guest"},</p>

            <p>Thank you for choosing LankaStay. Your booking has been successfully created.</p>

            <h3>Booking Details</h3>

            <ul>
              <li><strong>Booking ID:</strong> ${booking._id}</li>
              <li><strong>Hotel:</strong> ${roomData.hotel.hotelName}</li>
              <li><strong>Room Type:</strong> ${roomData.roomType}</li>
              <li><strong>Check-in:</strong> ${checkInDate.toDateString()}</li>
              <li><strong>Check-out:</strong> ${checkOutDate.toDateString()}</li>
              <li><strong>Guests:</strong> ${guestCount}</li>
              <li><strong>Nights:</strong> ${nights}</li>
              <li><strong>Total Price:</strong> ${process.env.CURRENCY || "Rs."} ${totalPrice}</li>
              <li><strong>Payment Method:</strong> ${paymentMethod || "Pay At Hotel"}</li>
            </ul>

            <p>We look forward to welcoming you!</p>

            <p><strong>Team LankaStay</strong></p>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);

      console.log("Booking confirmation email sent to:", user.email);
    } catch (emailError) {
      console.error("Booking email sending failed:", emailError);
    }

    return res.status(201).json({
      success: true,
      message: "Room booked successfully",
      booking,
    });
  } catch (error) {
    console.error("Booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// API to get all bookings made by the logged-in user
// GET /api/bookings/user-bookings
export const getUserBookings = async (req, res) => {
  try {
    const { id } = req.user;

    const bookings = await Booking.find({ user: id })
      .populate("room")
      .populate("hotel")
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error("Error fetching user bookings:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// API to get all bookings for hotels owned by the logged-in owner
// GET /api/bookings/hotel
export const getHotelBookings = async (req, res) => {
  try {
    const { id } = req.user;

    const hotels = await Hotel.find({ owner: id }).select("_id");

    if (hotels.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Hotels not found",
      });
    }

    const hotelIds = hotels.map((hotel) => hotel._id);

    const bookings = await Booking.find({
      hotel: { $in: hotelIds },
    })
      .populate("room")
      .populate("user", "name email")
      .populate("hotel")
      .sort({ createdAt: -1 });

    if (bookings.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Bookings not found",
      });
    }

    return res.json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error("Error fetching hotel bookings:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
