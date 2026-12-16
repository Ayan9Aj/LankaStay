import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

// Displays an individual hotel room card with animation and details.
const RoomCard = ({ room }) => {
  const navigate = useNavigate(); // Handles navigation to the room details page.

  return (
    // Adds a hover animation to the room card.
    <motion.div
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      <div className="w-full rounded-xl overflow-hidden transition-transform duration-200 ease-out bg-white shadow-xl p-3">
        <img
          src={room?.images?.[0]}
          alt=""
          className="w-full h-52 object-cover"
        />

        <h1 className="mt-3 px-4 pt-3 mb-1 text-lg font-semibold text-heading">
          {room.roomType}
        </h1>

        {/* Displays the room price and navigation button. */}
        <div className="flex items-center gap-4 justify-between">
          <p className="text-sm px-4 text-gray-600">
            ${room.pricePerNight}/per night
          </p>

          <button
            onClick={() => {
              navigate(`/room/${room._id}`);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-primary text-white rounded-md px-4 py-1 mb-3 cursor-pointer"
          >
            See Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Exports RoomCard for reuse in other components.
export default RoomCard;
