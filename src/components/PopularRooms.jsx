import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import RoomCard from "./RoomCard";

// Displays popular hotel rooms in a grid layout.
const PopularRooms = () => {
  const { roomData } = useContext(AppContext); // Gets room data from AppContext.

  return (
    // Main section displaying the popular rooms.
    <div className="py-12 px-4 overflow-x-hidden">
      <h1 className="text-heading text-3xl font-semibold text-center mx-auto mt-8">
        Popular Rooms
      </h1>

      <p className="text-paragraph text-sm text-center max-w-lg mx-auto mt-2">
        Explore our top rated rooms, loved by guests for comfort and location.
      </p>

      {/* Displays room cards dynamically using the roomData array. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 max-w-7xl mx-auto mt-12">
        {roomData.map((room) => (
          <RoomCard key={room._id} room={room} />
        ))}
      </div>
    </div>
  );
};

// Exports PopularRooms for use in other components.
export default PopularRooms;
