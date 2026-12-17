
// React animation library for smooth card entrance and hover effects.
import { motion } from "motion/react";

// useNavigate allows us to navigate to another page programmatically.
import { useNavigate } from "react-router-dom";

// Lucide icons used inside the room card.
import {
  MapPin,       // Displays the hotel location.
  ArrowUpRight, // Details/navigation icon.
  Star,         // Rating icon.
} from "lucide-react";

// Displays an individual room using the same image-overlay style as Hotels.jsx.
const RoomCard = ({ room, index = 0 }) => {

  // Provides navigation to the individual room details page.
  const navigate = useNavigate();

  // Converts the stored image filename into its complete backend image URL.
  const getImageURL = (image) => {
    if (!image) return "";

    // If the image already has a complete URL, use it directly.
    if (image.startsWith("http")) {
      return image;
    }

    // Get the backend URL from the frontend environment variable.
    // replace() removes a trailing slash to prevent double slashes.
    const backendURL = import.meta.env.VITE_BACKEND_URL?.replace(/\/$/, "");

    // If the image path already starts with "/", append it to the backend URL.
    if (image.startsWith("/")) {
      return `${backendURL}${image}`;
    }

    // Otherwise, the image is stored as a filename inside the uploads folder.
    return `${backendURL}/images/${image}`;
  };

  // Get hotel information from the populated room object.
  const hotelName = room?.hotel?.hotelName || "LankaStay Hotel";
  const hotelAddress = room?.hotel?.hotelAddress || "Explore this room";

  // Get the first room image and convert it into a usable URL.
  const roomImage = getImageURL(room?.images?.[0]);

  // Read the hotel rating if it exists.
  const hotelRating = room?.hotel?.rating;

  return (
    // Motion card: fades in and moves slightly upwards on hover.
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -5 }}
      className="group relative h-80 rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    >

      {/* Room background image */}
      {roomImage ? (
        <img
          src={roomImage}
          alt={room?.roomType || "Hotel room"}
          className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
          onError={(e) => {
            // Hide the broken image if the backend image cannot be loaded.
            e.currentTarget.style.display = "none";
          }}
        />
      ) : (
        // Fallback image when a room image is unavailable.
        <img
          src="/placeholder.png"
          alt="Room image unavailable"
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}

      {/* Dark gradient appears when the card is hovered. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Room type badge at the top-left corner. */}
      <div className="absolute top-4 left-4">
        <span className="px-3 py-1.5 bg-white/95 backdrop-blur-sm text-blue-700 text-xs font-bold rounded-lg shadow-sm">
          {room?.roomType || "Room"}
        </span>
      </div>

      {/* Hotel rating badge at the top-right corner. */}
      {hotelRating && (
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/95 px-3 py-1.5 rounded-lg shadow-sm group-hover:opacity-0 transition-opacity duration-300">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-bold text-gray-800">
            {hotelRating}
          </span>
        </div>
      )}

      {/* Room details appear over the image on hover. */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 text-white opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">

        {/* Hotel name */}
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-2">
          {hotelName}
        </p>

        {/* Room type heading */}
        <h2 className="text-xl font-bold mb-2">
          {room?.roomType || "Hotel Room"}
        </h2>

        {/* Hotel address */}
        <div className="flex items-start gap-2 text-gray-200 mb-4">
          <MapPin size={16} className="shrink-0 mt-0.5" />
          <p className="text-sm line-clamp-1">
            {hotelAddress}
          </p>
        </div>

        {/* Price and details navigation */}
        <div className="flex items-center justify-between gap-3 border-t border-white/30 pt-4">

          {/* Room price */}
          <div>
            <p className="text-xs text-gray-300">
              Price per night
            </p>
            <p className="text-lg font-bold">
              ₹{room?.pricePerNight}
            </p>
          </div>

          {/* Navigate to the individual room details page. */}
          <button
            onClick={() => {
              navigate(`/room/${room._id}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all duration-300"
          >
            Details
            <ArrowUpRight size={16} />
          </button>

        </div>
      </div>
    </motion.div>
  );
};

export default RoomCard;
