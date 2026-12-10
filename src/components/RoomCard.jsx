// Importing motion from motion/react to add hover animations to the card
import { motion } from "motion/react";
// Importing useNavigate hook from react-router-dom to navigate between pages programmatically
import { useNavigate } from "react-router-dom";

// RoomCard component receives a single 'room' object as a prop and displays its preview card
const RoomCard = ({ room }) => {
  // Initializing navigate function to redirect users when they click on "See Details"
  const navigate = useNavigate();

  return (
    // Animated wrapper div: slightly scales up the card (1.1x) smoothly when hovered over
    <motion.div whileHover={{ scale: 1.1 }} transition={{ duration: 2, ease: "easeInOut" }}>
      {/* Main card container div: sets white background, rounded corners, shadow, and inner padding */}
      <div className="w-full rounded-xl overflow-hidden transition-transform duration-200 ease-out bg-white shadow-xl p-3">
        {/* Room thumbnail image: displays the first image from the room's images array */}
        <img src={room?.images?.[0]} alt="" className="w-full h-52 object-cover" />

        {/* Room title heading: displays the room type (e.g., Deluxe, Suite) */}
        <h1 className="mt-3 px-4 pt-3 mb-1 text-lg font-semibold text-heading">
          {room.roomType}
        </h1>

        {/* Bottom row div: aligns the price per night on the left and the action button on the right */}
        <div className="flex items-center gap-4 justify-between">
          {/* Price paragraph: displays the nightly rate of the room */}
          <p className="text-sm px-4 text-gray-600">
            ${room.pricePerNight}/per night
          </p>

          {/* Action button: navigates to the selected room's details page and smoothly scrolls to the top */}
          <button
            onClick={() => {
              // Redirects to the dynamic single room route using the room's unique _id
              navigate(`/room/${room._id}`);
              // Smoothly scrolls the window back to the top of the page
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

// Exporting RoomCard component so it can be reused in PopularRooms and Rooms pages
export default RoomCard;