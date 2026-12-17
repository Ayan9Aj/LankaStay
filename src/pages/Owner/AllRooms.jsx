
import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "motion/react";
import {
  Plus,
  MapPin,
  Star,
  MoreVertical,
  Trash2,
  BedDouble,
  X,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { toast } from "react-hot-toast";

const AllRooms = () => {
  const { navigate, axios } = useContext(AppContext);

  // Room data fetched from the backend
  const [roomData, setRoomData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Menu, modal and delete states
  const [activeMenu, setActiveMenu] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [activeImage, setActiveImage] = useState(0);
  const [deletingRoomId, setDeletingRoomId] = useState(null);

  // Backend image URL
  const backendURL = import.meta.env.VITE_BACKEND_URL;

  const getImageURL = (image) => {
    if (!image) return "";
    if (image.startsWith("http")) return image;
    return `${backendURL}/images/${image}`;
  };

  // Fetch rooms registered by the logged-in owner
  const fetchOwnerRooms = async () => {
    try {
      const { data } = await axios.get("/api/room/get", {
        withCredentials: true,
      });

      if (data.success) {
        setRoomData(data.rooms || []);
      } else {
        toast.error(data.message || "Unable to fetch rooms");
      }
    } catch (error) {
      console.error("Fetch rooms error:", error);
      toast.error(
        // This will show the error message from the backend if available,
        // otherwise it will show a generic error message.
        error.response?.data?.message || "Failed to fetch rooms"
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch rooms when the page loads
  useEffect(() => {
    fetchOwnerRooms();
  }, []);

  // Delete confirmation toast
  const confirmDeleteRoom = (roomId) => {
    setActiveMenu(null);

    toast.custom(
      (t) => (
        <div
          className={`bg-white rounded-xl shadow-xl border border-gray-100 p-4 w-80 transition-all ${
            t.visible ? "animate-enter" : "animate-leave"
          }`}
        >
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-red-50 p-2 rounded-full">
              <Trash2 className="text-red-600" size={19} />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-800">
                Delete this room?
              </h3>

              <p className="text-xs text-gray-500 mt-1">
                Are you sure you want to delete this room?
                This action cannot be undone.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>

            <button
              onClick={() => {
                toast.dismiss(t.id);
                handleDeleteRoom(roomId);
              }}
              className="px-3 py-2 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ),
      {
        duration: Infinity,
        position: "top-center",
      }
    );
  };

  // Delete room from MongoDB
  const handleDeleteRoom = async (roomId) => {
    try {
      setDeletingRoomId(roomId);

      const { data } = await axios.delete(
        `/api/room/delete/${roomId}`,
        { withCredentials: true }
      );

      if (data.success) {
        setRoomData((prev) =>
          prev.filter((room) => room._id !== roomId)
        );

        if (selectedRoom?._id === roomId) {
          setSelectedRoom(null);
        }

        toast.success(data.message || "Room deleted successfully");
      } else {
        toast.error(data.message || "Unable to delete room");
      }
    } catch (error) {
      console.error("Delete room error:", error);
      toast.error(
        error.response?.data?.message || "Failed to delete room"
      );
    } finally {
      setDeletingRoomId(null);
      setActiveMenu(null);
    }
  };

  // Open room details modal
  const handleRoomClick = (room) => {
    setSelectedRoom(room);
    setActiveImage(0);
  };

  // Room images for modal gallery
  const modalImages = selectedRoom
    ? selectedRoom.images?.length
      ? selectedRoom.images
      : selectedRoom.image
      ? [selectedRoom.image]
      : []
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-6">

      {/* Page Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7 mb-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BedDouble className="text-blue-600 w-6 h-6" />

              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                All Rooms
              </h1>
            </div>

            <p className="text-gray-500 text-sm">
              Manage and view all the rooms registered under your hotels.
            </p>
          </div>

          <button
            onClick={() => navigate("/owner/add-room")}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition-all shadow-sm"
          >
            <Plus size={19} />
            Add New Room
          </button>
        </div>
      </div>

      {/* Room Listing */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-6">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            Your Registered Rooms
          </h2>

          <span className="text-sm text-gray-500">
            {roomData.length} Rooms
          </span>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">
            Loading your rooms...
          </div>
        ) : roomData.length === 0 ? (

          /* Empty State */
          <div className="text-center py-14">
            <BedDouble className="w-12 h-12 text-gray-300 mx-auto mb-4" />

            <h3 className="text-lg font-semibold text-gray-700">
              No Rooms Added Yet
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Add your first room to get started.
            </p>

            <button
              onClick={() => navigate("/owner/add-room")}
              className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition-all"
            >
              Add Room
            </button>
          </div>
        ) : (

          /* Room Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {roomData.map((room, index) => (
              <motion.div
                key={room._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                onClick={() => handleRoomClick(room)}
                className="relative border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white cursor-pointer"
              >
                {/* Three Dot Menu */}
                <div className="absolute top-3 right-3 z-10">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMenu(
                        activeMenu === room._id ? null : room._id
                      );
                    }}
                    disabled={deletingRoomId === room._id}
                    aria-label="Room options"
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-white/95 text-gray-700 shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <MoreVertical size={19} />
                  </button>

                  {activeMenu === room._id && (
                    <div className="absolute right-0 top-10 w-32 bg-white rounded-lg shadow-lg border border-gray-100 p-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          confirmDeleteRoom(room._id);
                        }}
                        disabled={deletingRoomId === room._id}
                        className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-600 rounded-md hover:bg-red-50 hover:text-red-600 transition-colors"
                      >
                        <Trash2 size={15} />
                        Delete
                      </button>
                    </div>
                  )}
                </div>

                {/* Room Image */}
                {room.images?.[0] ? (
                  <img
                    src={getImageURL(room.images[0])}
                    alt={room.roomType}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                    <BedDouble className="w-12 h-12 text-gray-300" />
                  </div>
                )}

                <div className="p-4">

                  {/* Hotel Name */}
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {room.hotel?.hotelName || "Hotel information unavailable"}
                  </h3>

                  {/* Hotel Address */}
                  <p className="text-gray-500 text-sm flex items-start gap-2">
                    <MapPin
                      size={16}
                      className="mt-0.5 shrink-0 text-blue-500"
                    />
                    {room.hotel?.hotelAddress || "Address unavailable"}
                  </p>

                  {/* Room Type */}
                  <div className="mt-4">
                    <div className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-indigo-50 border border-indigo-200 shadow-sm">
                      <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-indigo-100">
                        <BedDouble
                          size={19}
                          className="text-indigo-600"
                        />
                      </div>

                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-indigo-500">
                          Room Type
                        </span>

                        <span className="text-sm font-bold text-indigo-900 capitalize">
                          {room.roomType || "Not specified"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Room Amenities */}
                  <div className="flex flex-wrap items-center gap-2 mt-4">
                    {room.amenities?.slice(0, 4).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 border border-sky-100 rounded-lg"
                      >
                        {amenity}
                      </span>
                    ))}

                    {room.amenities?.length > 4 && (
                      <span className="text-xs text-gray-500">
                        +{room.amenities.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Price and Availability */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <p className="text-gray-700 font-semibold">
                      ₹{room.pricePerNight}
                      <span className="text-gray-400 text-xs font-normal">
                        {" "}/ night
                      </span>
                    </p>

                    <span
                      className={`text-xs font-medium px-2.5 py-1 rounded-lg ${
                        room.isAvailable !== false
                          ? "text-green-700 bg-green-50"
                          : "text-red-700 bg-red-50"
                      }`}
                    >
                      {room.isAvailable !== false
                        ? "Available"
                        : "Unavailable"}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Room Details Modal */}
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

            {/* Room Heading */}
            <div className="pr-10">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h2 className="text-2xl font-bold text-gray-800">
                  {selectedRoom.hotel?.hotelName || "Hotel"}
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
                      <CheckCircle className="w-3.5 h-3.5" />
                      Available
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" />
                      Not Available
                    </>
                  )}
                </span>
              </div>

              {/* Location and Rating */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-2">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>
                    {selectedRoom.hotel?.hotelAddress || "Address unavailable"}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-medium">
                    {selectedRoom.hotel?.rating ?? "N/A"}
                  </span>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            {modalImages.length > 0 && (
              <div className="mt-5">
                <img
                  src={getImageURL(modalImages[activeImage])}
                  alt={selectedRoom.roomType}
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />

                {modalImages.length > 1 && (
                  <div className="flex gap-3 mt-3 overflow-x-auto pb-1">
                    {modalImages.map((img, idx) => (
                      <img
                        key={idx}
                        src={getImageURL(img)}
                        alt={`Room image ${idx + 1}`}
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

            {/* Price */}
            <div className="mt-5 flex items-center justify-between bg-blue-50 px-4 py-3 rounded-xl">
              <span className="text-sm font-medium text-gray-600">
                Price Per Night
              </span>

              <span className="text-2xl font-bold text-blue-600">
                ₹{selectedRoom.pricePerNight}
              </span>
            </div>

            {/* Description */}
            <div className="mt-5">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Room Description
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {selectedRoom.description ||
                  "No description provided for this room."}
              </p>
            </div>

            {/* Amenities */}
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
