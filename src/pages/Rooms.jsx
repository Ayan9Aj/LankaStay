
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import RoomCard from "../components/RoomCard";

const Rooms = () => {
  // Get public rooms and their loading status from AppContext.
  const { publicRoomData, publicRoomsLoading } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-16 px-4 md:px-10 lg:px-20">

      {/* Page heading section */}
      <div className="max-w-7xl mx-auto mb-10">
        <p className="text-blue-600 font-semibold uppercase tracking-widest text-sm mb-3">
          Discover Your Stay
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Explore Our Rooms
        </h1>

        <p className="text-gray-500 mt-3 max-w-2xl">
          Find the perfect room for your next stay. Explore comfortable
          accommodations and choose the one that suits you best.
        </p>

        <div className="w-20 h-1 bg-blue-600 rounded-full mt-5" />
      </div>

      {/* Room listing section */}
      {publicRoomsLoading ? (
        <div className="max-w-7xl mx-auto text-center py-20">
          <p className="text-gray-500 text-lg">
            Loading rooms...
          </p>
        </div>
      ) : publicRoomData.length > 0 ? (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {publicRoomData.map((room, index) => (
            <RoomCard
              key={room._id}
              room={room}
              index={index}
            />
          ))}
        </div>
      ) : (
        /* Empty state when no rooms are available */
        <div className="max-w-7xl mx-auto text-center py-20">
          <h2 className="text-xl font-semibold text-gray-800">
            No Rooms Found
          </h2>

          <p className="text-gray-500 mt-2">
            There are currently no rooms available. Please check again later.
          </p>
        </div>
      )}
    </div>
  );
};

export default Rooms;
