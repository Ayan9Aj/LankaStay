
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Sparkles, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import RoomCard from "./RoomCard";

// Displays popular hotel rooms in a modern grid layout.
const PopularRooms = () => {
  const { publicRoomData, publicRoomsLoading } = useContext(AppContext);
  const navigate = useNavigate();

  // Show loading cards while rooms are being fetched.
  if (publicRoomsLoading) {
    return (
      <section className="py-20 px-4 bg-gradient-to-b from-white to-blue-50/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="h-9 w-56 bg-gray-200 rounded-lg mx-auto animate-pulse" />
            <div className="h-4 w-80 max-w-full bg-gray-100 rounded mx-auto mt-4 animate-pulse" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 animate-pulse"
              >
                <div className="h-56 bg-gray-200" />
                <div className="p-5 space-y-4">
                  <div className="h-5 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                  <div className="h-10 bg-gray-100 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-white via-blue-50/30 to-white">

      {/* Decorative background elements */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-24 w-72 h-72 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-sm font-semibold mb-5">
            <Sparkles size={16} />
            Discover Your Stay
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight">
            Popular <span className="text-blue-600">Rooms</span>
          </h1>

          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto mt-4 leading-relaxed">
            Explore our top rated rooms, loved by guests for comfort,
            quality and location.
          </p>

          <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-6" />
        </div>

        {/* Room Cards */}
        {publicRoomData.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {publicRoomData.map((room) => (
                <RoomCard key={room._id} room={room} />
              ))}
            </div>

            {/* View All Rooms */}
            <div className="flex justify-center mt-12">
              <button
                onClick={() => {
                  navigate("/rooms");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-3 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all duration-300 hover:-translate-y-1"
              >
                Explore All Rooms
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </>
        ) : (
          <div className="max-w-xl mx-auto text-center bg-white border border-gray-100 shadow-sm rounded-2xl p-10">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center mb-5">
              <Sparkles size={28} className="text-blue-600" />
            </div>

            <h2 className="text-xl font-semibold text-gray-800">
              No Rooms Available Yet
            </h2>

            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Our rooms will appear here once they are registered.
              Please check back soon.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularRooms;
