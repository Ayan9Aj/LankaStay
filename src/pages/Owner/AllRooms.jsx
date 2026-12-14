// Import React, useContext, useState hook, AppContext, Framer Motion, Lucide icons, and toast notifications
import React, { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "motion/react";
import { MapIcon, Star, X, CheckCircle, XCircle } from "lucide-react";
import toast from "react-hot-toast";

const AllRooms = () => {
  // Access roomData, setRoomsData, and navigate function from AppContext
  const { roomData, setRoomsData, navigate } = useContext(AppContext);

  // State to store the clicked room for the details pop-up modal and active preview image index
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  // Removes the selected room from the frontend list by its ID and shows a toast notification
  const handleDelete = (id) => {
    setRoomsData((prev) => prev.filter((room) => room._id !== id));
    if (selectedRoom?._id === id) {
      setSelectedRoom(null);
    }
    toast.success("Room deleted successfully!");
  };

  // Opens the room details modal and resets the image gallery to the first photo
  const handleRowClick = (room) => {
    setSelectedRoom(room);
    setActiveImage(0);
  };

  // Safely collect all available images for the selected room
  const modalImages = selectedRoom
    ? selectedRoom.images?.length
      ? selectedRoom.images
      : selectedRoom.image
      ? [selectedRoom.image]
      : []
    : [];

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
            <p className="text-gray-600">
              Manage your rooms here (click any room to view full details)
            </p>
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
                    onClick={() => handleRowClick(room)}
                    // Alternates row background colors for better readability and makes row clickable
                    className={`hover:bg-blue-50 transition-all duration-200 cursor-pointer ${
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

                    {/* Column 7: Delete action button (stopPropagation prevents opening modal on delete) */}
                    <td className="px-6 py-6">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(room._id);
                        }}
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

      {/* 3. Room Details Pop-up Modal: Opens when a room row is clicked */}
      {selectedRoom && (
        <div
          onClick={() => setSelectedRoom(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedRoom(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Hotel Name, Room Type & Availability Badge */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedRoom.hotel.name}
                </h2>
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
                  {selectedRoom.roomType}
                </span>
                <span
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                    selectedRoom.isAvailable !== false
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {selectedRoom.isAvailable !== false ? (
                    <>
                      <CheckCircle className="w-3.5 h-3.5" /> Available
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" /> Not Available
                    </>
                  )}
                </span>
              </div>

              {/* Location & Rating */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-2">
                <div className="flex items-center gap-1">
                  <MapIcon className="w-4 h-4 text-gray-400" />
                  <span>{selectedRoom.hotel.address}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-medium">{selectedRoom.hotel.rating}</span>
                </div>
              </div>
            </div>

            {/* Room Image Gallery (Main Image + Thumbnails if multiple images uploaded) */}
            {modalImages.length > 0 && (
              <div className="mt-5">
                <img
                  src={modalImages[activeImage]}
                  alt={selectedRoom.roomType}
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
                {modalImages.length > 1 && (
                  <div className="flex gap-3 mt-3 overflow-x-auto pb-1">
                    {modalImages.map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Thumbnail ${idx + 1}`}
                        onClick={() => setActiveImage(idx)}
                        className={`w-20 h-14 object-cover rounded-lg cursor-pointer transition-all ${
                          activeImage === idx
                            ? "ring-2 ring-blue-600 opacity-100"
                            : "opacity-65 hover:opacity-100"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Price Per Night */}
            <div className="mt-5 flex items-center justify-between bg-blue-50 px-4 py-3 rounded-xl">
              <span className="text-sm font-medium text-gray-600">
                Price Per Night
              </span>
              <span className="text-2xl font-bold text-blue-600">
                ${selectedRoom.pricePerNight}
              </span>
            </div>

            {/* Room Description */}
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Room Description
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {selectedRoom.description ||
                  "No description provided for this room."}
              </p>
            </div>

            {/* Room Amenities */}
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">
                Room Amenities
              </h3>
              <div className="flex flex-wrap gap-2">
                {selectedRoom.amenities?.length > 0 ? (
                  selectedRoom.amenities.map((amenity, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                    >
                      {amenity}
                    </span>
                  ))
                ) : (
                  <span className="text-sm text-gray-400">
                    No amenities listed
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllRooms;