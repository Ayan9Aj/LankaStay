
import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "motion/react";
import {
    Plus,
    MapPin,
    Star,
    MoreVertical,
    Trash2,
    Building2,
    X,
} from "lucide-react";
import { toast } from "react-hot-toast";

const AllHotels = () => {
    const { navigate, axios } = useContext(AppContext);

    const [hotelData, setHotelData] = useState([]);
    const [loading, setLoading] = useState(true);

    // Existing menu and delete states
    const [activeMenu, setActiveMenu] = useState(null);
    const [deletingHotelId, setDeletingHotelId] = useState(null);

    // Hotel details modal states
    const [selectedHotel, setSelectedHotel] = useState(null);

    // Backend image URL
    const getImageURL = (image) => {
        if (!image || typeof image !== "string") return "";

        if (image.startsWith("http")) return image;

        const backendURL = import.meta.env.VITE_BACKEND_URL?.replace(/\/$/, "");

        return backendURL
            ? `${backendURL}/images/${image.replace(/^\/+/, "")}`
            : `/images/${image.replace(/^\/+/, "")}`;
    };

    // Convert hotel amenities into an array
    const getAmenities = (amenities) => {
        if (Array.isArray(amenities)) return amenities;

        if (typeof amenities === "string") {
            return amenities
                .split(",")
                .map((amenity) => amenity.trim())
                .filter(Boolean);
        }

        return [];
    };

    // Fetch all hotels
    const fetchHotels = async () => {
        try {
            setLoading(true);

            const { data } = await axios.get("/api/hotel/get-all");

            if (data.success) {
                setHotelData(data.hotels || []);
            } else {
                toast.error(data.message || "Unable to fetch hotels");
            }
        } catch (error) {
            console.error("Fetch hotels error:", error);

            toast.error(
                error.response?.data?.message || "Failed to fetch hotels"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHotels();
    }, []);

    // Open hotel details modal
    const handleHotelClick = (hotel) => {
        setSelectedHotel(hotel);
        setActiveMenu(null);
    };

    // Close hotel details modal
    const closeHotelModal = () => {
        setSelectedHotel(null);
    };

    // Delete hotel
    const handleDeleteHotel = async (hotelId) => {
        try {
            setDeletingHotelId(hotelId);

            const { data } = await axios.delete(
                `/api/hotel/delete/${hotelId}`
            );

            if (data.success) {
                setHotelData((prev) =>
                    prev.filter((hotel) => hotel._id !== hotelId)
                );

                if (selectedHotel?._id === hotelId) {
                    setSelectedHotel(null);
                }

                toast.success(data.message || "Hotel deleted successfully");
            } else {
                toast.error(data.message || "Unable to delete hotel");
            }
        } catch (error) {
            console.error("Delete hotel error:", error);

            toast.error(
                error.response?.data?.message || "Failed to delete hotel"
            );
        } finally {
            setDeletingHotelId(null);
            setActiveMenu(null);
        }
    };

    // Delete confirmation toast
    const confirmDeleteHotel = (hotelId) => {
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
                                Delete this hotel?
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                                Are you sure you want to delete this hotel?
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
                                handleDeleteHotel(hotelId);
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

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-6">

            {/* Page Header */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7 mb-7">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Building2 className="text-blue-600 w-6 h-6" />

                            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                                All Hotels
                            </h1>
                        </div>

                        <p className="text-gray-500 text-sm">
                            Manage and view all the hotels registered under your account.
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/owner/register-hotel")}
                        className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-medium transition-all shadow-sm"
                    >
                        <Plus size={19} />
                        Register Hotel
                    </button>
                </div>
            </div>

            {/* Hotel Listing */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-gray-800">
                        Your Registered Hotels
                    </h2>

                    <span className="text-sm text-gray-500">
                        {hotelData.length} Hotels
                    </span>
                </div>

                {loading ? (
                    <div className="text-center py-12 text-gray-500">
                        Loading your hotels...
                    </div>
                ) : hotelData.length === 0 ? (
                    <div className="text-center py-14">
                        <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />

                        <h3 className="text-lg font-semibold text-gray-700">
                            No Hotels Registered Yet
                        </h3>

                        <p className="text-gray-500 text-sm mt-2">
                            Register your first hotel to get started.
                        </p>

                        <button
                            onClick={() => navigate("/owner/register-hotel")}
                            className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg transition-all"
                        >
                            Register Hotel
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {hotelData.map((hotel, index) => (
                            <motion.div
                                key={hotel._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08 }}
                                onClick={() => handleHotelClick(hotel)}
                                className="relative border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow bg-white cursor-pointer"
                            >
                                {/* Three Dot Menu */}
                                <div className="absolute top-3 right-3 z-10">
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();

                                            setActiveMenu(
                                                activeMenu === hotel._id
                                                    ? null
                                                    : hotel._id
                                            );
                                        }}
                                        disabled={deletingHotelId === hotel._id}
                                        aria-label="Hotel options"
                                        className="flex items-center justify-center w-8 h-8 rounded-full bg-white/95 text-gray-700 shadow-md hover:bg-gray-100 transition-colors"
                                    >
                                        <MoreVertical size={19} />
                                    </button>

                                    {activeMenu === hotel._id && (
                                        <div
                                            onClick={(e) => e.stopPropagation()}
                                            className="absolute right-0 top-10 w-32 bg-white rounded-lg shadow-lg border border-gray-100 p-1"
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    confirmDeleteHotel(hotel._id)
                                                }
                                                disabled={deletingHotelId === hotel._id}
                                                className="flex items-center gap-2 w-full px-3 py-2 text-sm text-gray-600 rounded-md hover:bg-red-50 hover:text-red-600 transition-colors"
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Hotel Image */}
                                {hotel.image ? (
                                    <img
                                        src={getImageURL(hotel.image)}
                                        alt={hotel.hotelName}
                                        className="w-full h-48 object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-48 bg-gray-100 flex items-center justify-center">
                                        <Building2 className="w-12 h-12 text-gray-300" />
                                    </div>
                                )}

                                <div className="p-4">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                                        {hotel.hotelName}
                                    </h3>

                                    <p className="text-gray-500 text-sm flex items-start gap-2">
                                        <MapPin
                                            size={16}
                                            className="mt-0.5 shrink-0 text-blue-500"
                                        />
                                        {hotel.hotelAddress}
                                    </p>

                                    {/* Hotel Amenities */}
                                    <div className="flex flex-wrap items-center gap-2 mt-4">
                                        {getAmenities(hotel.amenities).map(
                                            (amenity, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-2.5 py-1.5 text-xs font-medium text-sky-700 bg-sky-50 border border-sky-100 rounded-lg hover:bg-blue-200 hover:text-blue-800 hover:border-blue-200 transition-all duration-200 cursor-default"
                                                >
                                                    {amenity}
                                                </span>
                                            )
                                        )}
                                    </div>

                                    {/* Price and Rating */}
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                                        <p className="text-gray-700 font-medium">
                                            ₹{hotel.price}
                                            <span className="text-gray-400 text-xs font-normal">
                                                {" "}/ night
                                            </span>
                                        </p>

                                        <p className="flex items-center gap-1 text-gray-700 text-sm">
                                            <Star
                                                size={16}
                                                className="text-yellow-500 fill-yellow-500"
                                            />
                                            {hotel.rating}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Hotel Details Modal */}
            {/* hotel details window that shows the hotel information when a hotel is clicked. 
            It includes the hotel name, address, rating, image, price per night, 
            and amenities. The modal can be closed by clicking outside of it or on the close button. */}
            {selectedHotel && (
                <div
                    onClick={closeHotelModal}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative"
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeHotelModal}
                            aria-label="Close hotel details"
                            className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        {/* Hotel Heading */}
                        <div className="pr-10">
                            <h2 className="text-2xl font-bold text-gray-800">
                                {selectedHotel.hotelName}
                            </h2>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-3">
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <span>
                                        {selectedHotel.hotelAddress}
                                    </span>
                                </div>

                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                    <span className="font-medium">
                                        {selectedHotel.rating ?? "N/A"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Hotel Image */}
                        {selectedHotel.image && (
                            <div className="mt-5">
                                <img
                                    src={getImageURL(selectedHotel.image)}
                                    alt={selectedHotel.hotelName}
                                    className="w-full h-64 object-cover rounded-xl shadow-md"
                                />
                            </div>
                        )}

                        {/* Hotel Price */}
                        <div className="mt-5 flex items-center justify-between bg-blue-50 px-4 py-3 rounded-xl">
                            <span className="text-sm font-medium text-gray-600">
                                Price Per Night
                            </span>

                            <span className="text-2xl font-bold text-blue-600">
                                ₹{selectedHotel.price}
                            </span>
                        </div>

                        {/* Hotel Amenities */}
                        <div className="mt-5">
                            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-2">
                                Hotel Amenities
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {getAmenities(selectedHotel.amenities).length > 0 ? (
                                    getAmenities(selectedHotel.amenities).map(
                                        (amenity, index) => (
                                            <span
                                                key={index}
                                                className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                                            >
                                                {amenity}
                                            </span>
                                        )
                                    )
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

export default AllHotels;
