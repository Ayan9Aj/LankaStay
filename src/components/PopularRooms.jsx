// Importing useContext hook from React to access shared global state
import { useContext } from "react";
// Importing AppContext to retrieve the room data stored centrally
import { AppContext } from "../context/AppContext";
// Importing the RoomCard component to display individual room details
import RoomCard from "./RoomCard";

// PopularRooms component displays a grid of top-rated hotel rooms on the page
const PopularRooms = () => {
  // Extracting roomData array from AppContext using useContext
  const { roomData } = useContext(AppContext);

  return (
    // Main container div: adds vertical/horizontal padding and prevents horizontal overflow
    <div className="py-12 px-4 overflow-x-hidden">
      {/* Section main heading: centered title for the Popular Rooms section */}
      <h1 className="text-heading text-3xl font-semibold text-center mx-auto mt-8">
        Popular Rooms
      </h1>

      {/* Subtitle paragraph: brief description centered below the main heading */}
      <p className="text-paragraph text-sm text-center max-w-lg mx-auto mt-2">
        Explore our top rated rooms, loved by guests for comfort and location.
      </p>

      {/* Responsive grid container div: shows 1 column on mobile, 2 on medium screens, and 4 on large screens */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-4 max-w-7xl mx-auto mt-12">
        {/* Looping through roomData array to render a RoomCard component for each room */}
        {roomData.map((room) => (
          // Passing unique key (_id) and individual room object as props to RoomCard
          <RoomCard key={room._id} room={room} />
        ))}
      </div>
    </div>
  );
};

// Exporting PopularRooms component so it can be used in the Home page or other components
export default PopularRooms;