import { useContext, useState } from "react";
import { useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import {  MapPin,Star,Calendar,Users,CheckCircle,XCircle,User,Wifi,Car,Coffee,Tv,Wind,Bath,Utensils,Mountain,Eye,Building,TreePine,BedDouble,Sparkles,ShieldCheck,ArrowLeft,ChevronLeft,ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";
//single room page component that displays detailed information about a specific hotel room,
//  including images, amenities, and a booking form.
const SingleRoom = () => {
  const { publicRoomData, publicRoomsLoading, axios, navigate } =
    useContext(AppContext);
  //publicRoomData contains the list of rooms fetched from the backend,
  //  and publicRoomsLoading indicates whether the data is still being loaded.
  const { id } = useParams();

  const [selectedImage, setSelectedImage] = useState(0);

  // Keep all booking form values together for consistent updates and submission.
  const [bookingData, setBookingData] = useState({
    checkIn: "",
    checkOut: "",
    person: 1,
  });

  // Track the availability request and approval for the currently selected dates.
  const [isCheckingAvailability, setIsCheckingAvailability] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);

  // Any change to the booking details requires availability to be checked again.
  const onChangeHandler = (e) => {
    setBookingData((previousData) => ({
      ...previousData,
      [e.target.name]: e.target.value,
    }));
    setIsAvailable(false);
  };

  // Find the selected room from public room data.
  const room = publicRoomData.find((r) => r._id === id);

  // Convert stored image filenames into backend image URLs.

  // Converts an image filename or path into a complete image URL.
  const getImageURL = (image) => {
    // If no image value is provided, return an empty string.
    if (!image) return "";

    // If the image already has a complete URL (e.g. https://example.com/image.jpg),
    // return it directly without modifying it.
    if (image.startsWith("http")) return image;

    // Gets the backend URL from the frontend .env file.
    // replace(/\/$/, "") removes the trailing slash, if one exists.
    const backendURL = import.meta.env.VITE_BACKEND_URL?.replace(/\/$/, "");

    // Avoid creating an invalid URL if the backend URL is not configured.
    if (!backendURL) return image;

    // Handle paths that already include a leading slash.
    if (image.startsWith("/")) return `${backendURL}${image}`;

    // Otherwise, treat the value as an image filename.
    return `${backendURL}/images/${image}`;
  };

  // Supports both string and array amenities.
  const normalizeAmenities = (amenities) => {
    if (!amenities) return [];

    if (Array.isArray(amenities)) {
      return amenities.filter(Boolean);
    }

    if (typeof amenities === "string") {
      return amenities
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    return [];
  };

  // Selects suitable icons for common amenities.
  const getAmenityIcon = (amenity) => {
    const name = amenity.toLowerCase();

    if (name.includes("wifi") || name.includes("internet")) return Wifi;
    if (name.includes("parking")) return Car;
    if (name.includes("breakfast") || name.includes("coffee")) return Coffee;
    if (name.includes("tv")) return Tv;
    if (name.includes("air") || name.includes("ac")) return Wind;
    if (name.includes("bath") || name.includes("pool") || name.includes("spa"))
      return Bath;
    if (name.includes("kitchen") || name.includes("food")) return Utensils;
    if (name.includes("mountain")) return Mountain;
    if (name.includes("ocean") || name.includes("view")) return Eye;
    if (name.includes("garden")) return TreePine;
    if (name.includes("desk") || name.includes("balcony")) return Building;

    return CheckCircle;
  };

  // Check whether the selected dates are available for this room.
  const checkRoomAvailability = async () => {
    const { checkIn, checkOut } = bookingData;

    if (!checkIn || !checkOut) {
      toast.error("Please select both check-in and check-out dates.");
      return false;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      toast.error("Check-out date must be after check-in date.");
      return false;
    }

    if (
      !Number.isInteger(Number(bookingData.person)) ||
      Number(bookingData.person) < 1
    ) {
      toast.error("Please provide a valid number of guests.");
      return false;
    }

    try {
      setIsCheckingAvailability(true);

      const { data } = await axios.post("/api/bookings/check-availability", {
        room: room._id,
        checkInDate: checkIn,
        checkOutDate: checkOut,
      });

      if (data.success && data.isAvailable) {
        setIsAvailable(true);
        toast.success("Room is available. You can book now.");
        return true;
      }

      setIsAvailable(false);
      toast.error(
        data.message || "This room is not available for the selected dates.",
      );
      return false;
    } catch (error) {
      setIsAvailable(false);
      console.error("Availability check error:", error);
      toast.error(
        error.response?.data?.message ||
          "Unable to check room availability. Please try again.",
      );
      return false;
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  // First submit checks availability; the next submit creates the booking.
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!isAvailable) {
      await checkRoomAvailability();
      return;
    }

    try {
      setIsCheckingAvailability(true);

      const { data } = await axios.post("/api/bookings/book", {
        room: room._id,
        checkInDate: bookingData.checkIn,
        checkOutDate: bookingData.checkOut,
        persons: Number(bookingData.person),
        paymentMethod: "Pay At Hotel",
      });

      if (data.success) {
        toast.success(data.message || "Room booked successfully.");
        navigate("/my-bookings");
        window.scrollTo(0, 0);
      } else {
        toast.error(data.message || "Unable to complete your booking.");
      }
    } catch (error) {
      console.error("Booking request error:", error);
      toast.error(
        error.response?.data?.message || "Booking failed. Please try again.",
      );
    } finally {
      setIsCheckingAvailability(false);
    }
  };

  // Loading state.
  if (publicRoomsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-500 font-medium">
            Loading room details...
          </p>
        </div>
      </div>
    );
  }

  // Room not found state.
  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white px-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-10 text-center">
          <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <BedDouble size={38} className="text-blue-600" />
          </div>

          <h2 className="text-2xl font-bold text-gray-900">Room Not Found</h2>

          <p className="text-gray-500 mt-3 leading-relaxed">
            Sorry, this room may have been removed or is currently unavailable.
          </p>

          <button
            onClick={() => navigate("/rooms")}
            className="mt-7 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all"
          >
            Explore Other Rooms
          </button>
        </div>
      </div>
    );
  }

  const hotel = room.hotel || {};
  const images = room.images || [];
  const roomAmenities = normalizeAmenities(room.amenities);
  const hotelAmenities = normalizeAmenities(hotel.amenities);

  const currentImage = images[selectedImage];

  const ownerName = typeof hotel.owner === "object" ? hotel.owner?.name : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/30">
      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        {/* Back Navigation */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 font-medium mb-7 transition-colors"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* Room Header */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8 mb-8">
          <div className="flex flex-col lg:flex-row justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                <Sparkles size={14} />
                Discover Your Stay
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                {room.roomType}
              </h1>

              <div className="flex items-center gap-2 text-gray-500 mt-3">
                <MapPin size={18} className="text-blue-600 shrink-0" />
                <span>{hotel.hotelAddress || "Address unavailable"}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-5">
                {hotel.rating && (
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-amber-50 text-amber-700 rounded-xl text-sm font-semibold">
                    <Star size={16} className="fill-amber-400 text-amber-400" />
                    {hotel.rating}
                  </div>
                )}

                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold ${
                    room.isAvailable
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {room.isAvailable ? (
                    <>
                      <CheckCircle size={16} />
                      Available
                    </>
                  ) : (
                    <>
                      <XCircle size={16} />
                      Not Available
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:text-right">
              <p className="text-sm text-gray-400 font-medium">
                Price per night
              </p>

              <h2 className="text-3xl font-bold text-blue-600 mt-1">
                ₹{room.pricePerNight}
              </h2>
            </div>
          </div>
        </div>

        {/* Main Content and Sticky Booking Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Room Image Gallery */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5 sm:p-7">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Room Gallery
                  </h2>
                  <p className="text-sm text-gray-400 mt-1">
                    Explore every corner of your room.
                  </p>
                </div>

                <span className="text-sm text-gray-500 font-medium">
                  {images.length > 0
                    ? `${selectedImage + 1} / ${images.length}`
                    : "0 Images"}
                </span>
              </div>

              {images.length > 0 ? (
                <>
                  <div className="relative group">
                    <img
                      src={getImageURL(currentImage)}
                      alt={`${room.roomType} ${selectedImage + 1}`}
                      className="w-full h-72 sm:h-[420px] object-cover rounded-2xl"
                    />

                    {images.length > 1 && (
                      <>
                        <button
                          onClick={() =>
                            setSelectedImage(
                              (selectedImage - 1 + images.length) %
                                images.length,
                            )
                          }
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg flex items-center justify-center transition"
                          aria-label="Previous image"
                        >
                          <ChevronLeft size={22} />
                        </button>

                        <button
                          onClick={() =>
                            setSelectedImage(
                              (selectedImage + 1) % images.length,
                            )
                          }
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-gray-800 shadow-lg flex items-center justify-center transition"
                          aria-label="Next image"
                        >
                          <ChevronRight size={22} />
                        </button>
                      </>
                    )}
                  </div>

                  <div className="grid grid-cols-4 gap-3 mt-4">
                    {images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`rounded-xl overflow-hidden border-2 transition-all ${
                          selectedImage === index
                            ? "border-blue-600 ring-2 ring-blue-100"
                            : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img
                          src={getImageURL(image)}
                          alt={`Room thumbnail ${index + 1}`}
                          className="w-full h-20 sm:h-24 object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="h-72 bg-slate-50 rounded-2xl flex flex-col items-center justify-center text-gray-400">
                  <BedDouble size={48} />
                  <p className="mt-3">No room images available</p>
                </div>
              )}
            </div>

            {/* About Room */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <BedDouble className="text-blue-600" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    About This Room
                  </h2>
                  <p className="text-xs text-gray-400">
                    Everything you need to know
                  </p>
                </div>
              </div>

              <p className="text-gray-600 leading-8">
                {room.description || "No room description available."}
              </p>
            </div>

            {/* Room Amenities */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Sparkles className="text-blue-600" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Room Amenities
                  </h2>
                  <p className="text-xs text-gray-400">
                    Comforts included with this room
                  </p>
                </div>
              </div>

              {roomAmenities.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {roomAmenities.map((amenity, index) => {
                    const IconComponent = getAmenityIcon(amenity);

                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-4 bg-blue-50/70 hover:bg-blue-100/70 border border-blue-100/70 rounded-xl transition-colors"
                      >
                        <IconComponent
                          size={20}
                          className="text-blue-600 shrink-0"
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {amenity}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">
                  No room amenities listed.
                </p>
              )}
            </div>

            {/* Hotel Amenities */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <Building className="text-indigo-600" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Hotel Amenities
                  </h2>
                  <p className="text-xs text-gray-400">
                    Facilities available at the hotel
                  </p>
                </div>
              </div>

              {hotelAmenities.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {hotelAmenities.map((amenity, index) => {
                    const IconComponent = getAmenityIcon(amenity);

                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-4 bg-indigo-50/70 hover:bg-indigo-100/70 border border-indigo-100/70 rounded-xl transition-colors"
                      >
                        <IconComponent
                          size={20}
                          className="text-indigo-600 shrink-0"
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {amenity}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-gray-400 text-sm">
                  No hotel amenities listed.
                </p>
              )}
            </div>

            {/* Hotel Information */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center">
                  <ShieldCheck className="text-emerald-600" size={22} />
                </div>

                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    Hotel Information
                  </h2>
                  <p className="text-xs text-gray-400">About the property</p>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                {hotel.hotelName || "Hotel"}
              </h3>

              <p className="flex items-start gap-2 text-gray-500 mt-3 text-sm">
                <MapPin size={17} className="text-blue-600 shrink-0 mt-0.5" />
                {hotel.hotelAddress || "Address unavailable"}
              </p>

              {ownerName && (
                <p className="flex items-center gap-2 text-gray-500 mt-3 text-sm">
                  <User size={17} className="text-blue-600" />
                  Managed by {ownerName}
                </p>
              )}
            </div>
          </div>

          {/* Sticky Booking Panel */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-blue-900/5 overflow-hidden">
              {/* Booking Card Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                <p className="text-blue-100 text-sm font-medium">
                  Your next stay starts here
                </p>

                <h2 className="text-2xl font-bold mt-1">Book This Room</h2>

                <div className="flex items-center gap-2 mt-4">
                  <span className="text-3xl font-bold">
                    ₹{room.pricePerNight}
                  </span>
                  <span className="text-blue-100 text-sm">/ night</span>
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={onSubmitHandler} className="p-6 space-y-5">
                {/* Check-in */}
                <div>
                  <label
                    htmlFor="checkIn"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <Calendar size={16} className="inline mr-2 text-blue-600" />
                    Check-in Date
                  </label>

                  <input
                    id="checkIn"
                    name="checkIn"
                    type="date"
                    min={new Date().toISOString().split("T")[0]}
                    value={bookingData.checkIn}
                    onChange={onChangeHandler}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Check-out */}
                <div>
                  <label
                    htmlFor="checkOut"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <Calendar size={16} className="inline mr-2 text-blue-600" />
                    Check-out Date
                  </label>

                  <input
                    id="checkOut"
                    name="checkOut"
                    type="date"
                    min={
                      bookingData.checkIn ||
                      new Date().toISOString().split("T")[0]
                    }
                    value={bookingData.checkOut}
                    onChange={onChangeHandler}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Number of Guests */}
                <div>
                  <label
                    htmlFor="person"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    <Users size={16} className="inline mr-2 text-blue-600" />
                    Number of Guests
                  </label>

                  <input
                    id="person"
                    name="person"
                    type="number"
                    min="1"
                    step="1"
                    value={bookingData.person}
                    onChange={onChangeHandler}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  />
                </div>

                {/* Price and payment summary */}
                <div className="border-t border-gray-100 pt-5">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm">
                      Price per night
                    </span>

                    <span className="font-bold text-gray-900">
                      ₹{room.pricePerNight}
                    </span>
                  </div>

                  <div className="flex justify-between items-center mt-3">
                    <span className="text-gray-500 text-sm">
                      Payment method
                    </span>

                    <span className="font-semibold text-gray-900 text-sm">
                      Pay At Hotel
                    </span>
                  </div>
                </div>

                {/* Check availability first, then submit the booking. */}
                <button
                  type="submit"
                  disabled={
                    room.isAvailable === false || isCheckingAvailability
                  }
                  className={`w-full py-4 rounded-xl font-bold text-white transition-all duration-300 ${
                    room.isAvailable !== false && !isCheckingAvailability
                      ? "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20 hover:-translate-y-0.5"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  {isCheckingAvailability
                    ? "Checking Availability..."
                    : room.isAvailable === false
                      ? "Currently Unavailable"
                      : isAvailable
                        ? "Book Now"
                        : "Check Availability"}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                  <ShieldCheck size={15} className="text-emerald-500" />
                  Your booking will be submitted after availability is
                  confirmed.
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleRoom;
