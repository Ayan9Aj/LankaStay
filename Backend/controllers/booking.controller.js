import Booking from "../models/booking.model.js";
import Room from "../models/room.model.js";
import Hotel from "../models/hotel.model.js";
import User from "../models/user.model.js";

//function to check Availability of rooms
export const checkAvailability=async({
    room,
    chheckInDate,
    checkOutDate,})=>{
    try{
        const bookings=await Booking.find({
            room,
            checkInDate:{$lte:checkOutDate},
            checkOutDate:{$gte:checkInDate}
        });
        const isAvailable=bookings.length===0;
        return isAvailable;
    }catch(error){
        console.log("error",error);
    }
};

//API to check availability of rooms
//post api/booking/check-availability
export const checkRoomAvailability=async(req,res)=>{
    try{
        const{room,checkInDate,checkOutDate}=req.body;
        const isAvailable=await checkAvailability({
            room,
            checkInDate,
            checkOutDate,
        });

        res.json({success:true,isAvailable});

    }catch(error){
        res.status(500).json({message:"internal server error"});
    }
};



//api to book a room
//POST /api/bookings/book

export const bookRoom=async(req,res)=>{
    try{

        const {id}=req.user;
        const {room,checkInDate,checkOutDate,persons,paymentMethod}=
        req.body;

         //before  booking check availability
        const isAvailable=await checkAvailability({
            room,
            checkInDate,
            checkOutDate,
        });

        if(!isAvailable){
            return res.status(400).json({message:"room is not available ",sccess:false });
        }

        //get total price
        const roomData=await Room.findById(room).populate("hotel");
        let totalPrice=roomData.pricePerNight;

        //calculate total price based on  nights
        const checkIn=new Date(checkInDate);
        const checkOut=new Date(checkOutDate);
        const timeDiff=checkOut.getTime()-checkIn.getTime();
        const nights=Math.ceil(timeDiff/(1000*3600*24));
        totalPrice*=nights;

        const booking=await Booking.create({
            user:id,
            room,
            hotel:roomData.hotel._id,            
            checkIn,
            checkOut,
            persons,
            totalPrice,
            paymentMethod
        });

       res.json({success:true,message:"Room Booked Succcessfully",});

    }catch(error){
        res.status(500).json({message:"internal server error"});
    }
};


//api to get all bookings of a user
//GET /api/bookings/user-bookings
export const getUserBookings=async(req,res)=>{
    try{
        const {id}=req.user;
        const bookings=await Booking.find({user:id})
        .populate("room","hotel")
        .sort({createdAt:-1});
        res.json({success:true,bookings});
    }catch(error){
        res.status(500).json({message:"internal server error"});
    }
};

//api to get all booking for a hotel
//GET /api/bookings/hotel

export const getHotelBookings=async(req,res)=>{
    try{
        const {id}=req.user;
        const hotel=await Hotel.find({owner:id});
    }
};


//timestamp 22:11