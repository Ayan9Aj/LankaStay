// import Room from "../models/room.model.js";

// export const addRoom=async(req,res)=>{
//     try {
//         const {
//             roomType,
//             hotel,
//             pricePerNight,
//             description,
//             amenities,
//             isAvailable,
//         }=req.body;

//         const image=req.files?.map((file)=>file.filename);

//         const newRoom= await Room.create({
//             roomType,
//             hotel,
//             pricePerNight,
//             description,
//             amenities,
//             isAvailable,
//             images:image,
//         });

//         return res.status(201).json({message: "Room added successfully", success: true});
//     } catch (error) {
//          return res.status(500).json({message:"Internal server error"});        
//     }
// };

// //1. Get all rooms for specific owner

// export const getOwnerRooms=async(req,res)=>{
//     try{
//         const{id}=req.user;
//         const rooms =await Room.find({hotel:id});
//         return res.status(200).json({rooms,success:true});
//     }catch(error){
//         return res.status(500).json({message:"Internal server error"});      
//     }
// };