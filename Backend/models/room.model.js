
// import mongoose from "mongoose";

// const roomSchema = new mongoose.Schema(
//     {
//         hotel: {
//             type: mongoose.Schema.Types.ObjectId,
//             ref: "Hotel",
//             required: true,
//         },

//         roomType: {
//             type: String,
//             required: true,
//             trim: true,
//         },

//         pricePerNight: {
//             type: Number,
//             required: true,
//             min: 0,
//         },

//         description: {
//             type: String,
//             required: true,
//         },

//         images: {
//             type: [String],
//             required: true,
//         },

//         amenities: {
//             type: [String],
//             default: [],
//         },

//         isAvailable: {
//             type: Boolean,
//             default: true,
//         },
//     },
//     {
//         timestamps: true,
//     }
// );

// const Room = mongoose.model("Room", roomSchema);

// export default Room;
