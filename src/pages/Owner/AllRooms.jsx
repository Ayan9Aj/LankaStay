// Import React, useContext hook, AppContext, Framer Motion, Lucide icons, and toast notifications
import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "motion/react";
import { MapIcon, Star } from "lucide-react";
import toast from "react-hot-toast";

const AllRooms = () => {
  // Access roomData, setRoomsData, and navigate function from AppContext
  const { roomData, setRoomsData, navigate } = useContext(AppContext);

  // Removes the selected room from the frontend list by its ID and shows a toast notification
  const handleDelete = (id) => {
    setRoomsData((prev) => prev.filter((room) => room._id !== id));
    toast.success("Room deleted successfully!");
  };

  return (
    // Main page wrapper with a light blue gradient background and padding
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 1. Top Header Section: Displays title, subtitle, and Add New Room button */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-center bg-white rounded-2xl shadow-xl p-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Your All Rooms
            </h1>
            <p className="text-gray-600">Manage your rooms here</p>
          </div>
          {/* Animated button: navigates to '/owner/add-room' on click */}
          <motion.button
            className="bg-primary text-white px-6 py-2 rounded-md cursor-pointer"
            onClick={() => navigate("/owner/add-room")}
            whileHover={{ scale: 1.05 }}
            transition={{ ease: "easeInOut", duration: 0.3 }}
          >
            Add New Room
          </motion.button>
        </div>

        {/* 2. Room Table Section: Displays all rooms in a structured table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Enables horizontal scrolling on smaller screens */}
          <div className="overflow-auto">
            <table className="w-full">
              {/* Table Header: Defines column titles */}
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Hotel
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Room Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Price/Night
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Amenities
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>

              {/* Table Body: Maps through roomData array to render each room row */}
              <tbody className="divide-y divide-gray-100">
                {roomData?.map((room, index) => (
                  <tr
                    key={room._id}
                    // Alternates row background colors for better readability
                    className={`hover:bg-blue-50 transition-all duration-200 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    {/* Column 1: Room thumbnail image and hotel name */}
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={room.images?.[0] || room.image}
                            alt={room.roomType}
                            className="w-20 h-16 rounded-xl object-cover shadow-md"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                            {room.hotel.name}
                          </h3>
                        </div>
                      </div>
                    </td>

                    {/* Column 2: Room type (e.g., Single, Double, Deluxe) */}
                    <td className="px-6 py-6">
                      <span className="text-gray-600 text-sm leading-relaxed">
                        {room.roomType}
                      </span>
                    </td>

                    {/* Column 3: Map icon and hotel address */}
                    <td className="px-6 py-6">
                      <div className="flex items-start space-x-2">
                        <MapIcon className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {room.hotel.address}
                        </span>
                      </div>
                    </td>

                    {/* Column 4: Star icon and hotel rating */}
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {room.hotel.rating}
                        </span>
                      </div>
                    </td>

                    {/* Column 5: Room rate per night */}
                    <td className="px-6 py-6">
                      <span className="text-gray-600 text-sm font-semibold leading-relaxed">
                        ${room.pricePerNight}
                      </span>
                    </td>

                    {/* Column 6: Room amenities displayed as badges */}
                    <td className="px-6 py-6">
                      <div className="flex flex-wrap gap-1">
                        {room.amenities?.map((amenity, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Column 7: Delete action button */}
                    <td className="px-6 py-6">
                      <button
                        onClick={() => handleDelete(room._id)}
                        className="bg-red-500 hover:bg-red-600 transition-colors text-white py-1 px-4 rounded-full cursor-pointer"
                      >
                        delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllRooms;