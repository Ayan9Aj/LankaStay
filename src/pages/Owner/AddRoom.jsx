
import { useState, useContext, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-hot-toast";

const AddRoom = () => {
  const { axios, navigate } = useContext(AppContext);

  // Store room details and selected images
  const [roomData, setRoomData] = useState({
    hotel: "",
    roomType: "",
    pricePerNight: "",
    description: "",
    images: [null, null, null, null],
    amenities: [],
    isAvailable: true,
  });

  const [amenityInput, setAmenityInput] = useState("");

  // Store hotels belonging to the logged-in owner
  const [hotelData, setHotelData] = useState([]);

  // Loading states
  const [loading, setLoading] = useState(false);
  const [fetchingHotels, setFetchingHotels] = useState(true);

  // Fetch hotels registered by the logged-in owner
  useEffect(() => {
    const fetchOwnerHotels = async () => {
      try {
        const { data: response } = await axios.get("/api/hotel/get");

        if (response.success) {
          setHotelData(response.hotels || []);
        } else {
          toast.error(response.message || "Unable to fetch hotels");
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to fetch hotels"
        );
      } finally {
        setFetchingHotels(false);
      }
    };

    fetchOwnerHotels();
  }, [axios]);

  // Handle normal input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setRoomData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Add a custom room amenity
  const handleAddAmenity = (e) => {
    e.preventDefault();

    const newAmenity = amenityInput.trim();

    if (!newAmenity) {
      return toast.error("Please enter an amenity");
    }

    // Prevent duplicate amenities (case-insensitive)
    const alreadyExists = roomData.amenities.some(
      (item) => item.toLowerCase() === newAmenity.toLowerCase()
    );

    if (alreadyExists) {
      return toast.error("This amenity has already been added");
    }

    setRoomData((prev) => ({
      ...prev,
      amenities: [...prev.amenities, newAmenity],
    }));

    setAmenityInput("");
  };

  // Remove an amenity
  const handleRemoveAmenity = (amenityToRemove) => {
    setRoomData((prev) => ({
      ...prev,
      amenities: prev.amenities.filter(
        (item) => item !== amenityToRemove
      ),
    }));
  };

  // Handle image selection
  const handleImageChange = (e, index) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    const updatedImages = [...roomData.images];
    updatedImages[index] = selectedFile;

    setRoomData((prev) => ({
      ...prev,
      images: updatedImages,
    }));
  };

  // Submit room details to the backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!roomData.hotel) {
      return toast.error("Please select a hotel");
    }

    if (!roomData.images.some((image) => image !== null)) {
      return toast.error("Please upload at least one room image");
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("hotel", roomData.hotel);
      formData.append("roomType", roomData.roomType);
      formData.append("pricePerNight", roomData.pricePerNight);
      formData.append("description", roomData.description);
      formData.append("isAvailable", roomData.isAvailable);

      // Send amenities as individual array entries
      roomData.amenities.forEach((amenity) => {
        formData.append("amenities", amenity);
      });

      // Append selected images
      for (let i = 0; i < roomData.images.length; i++) {
        if (roomData.images[i]) {
          formData.append("images", roomData.images[i]);
        }
      }

      const { data: response } = await axios.post(
        "/api/room/add",
        formData
      );

      if (response.success) {
        toast.success(response.message || "Room added successfully");
        navigate("/owner/rooms");
      } else {
        toast.error(response.message || "Failed to add room");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-6">

      {/* Page Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7 mb-7">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Add Room
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Add room details, upload images, and make your room available
          for customers.
        </p>
      </div>

      {/* Room Registration Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-8">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            Room Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Hotel and Room Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Select Hotel */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Hotel
                </label>

                <select
                  name="hotel"
                  value={roomData.hotel}
                  onChange={handleChange}
                  required
                  disabled={fetchingHotels || hotelData.length === 0}
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition disabled:bg-gray-100 disabled:cursor-not-allowed"
                >
                  <option value="">
                    {fetchingHotels
                      ? "Loading hotels..."
                      : hotelData.length === 0
                        ? "No hotels available"
                        : "Choose a hotel"}
                  </option>

                  {hotelData.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.hotelName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Room Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Room Type
                </label>

                <input
                  type="text"
                  name="roomType"
                  placeholder="Enter room type"
                  value={roomData.roomType}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

              {/* Price Per Night */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Per Night (RS.)
                </label>

                <input
                  type="number"
                  name="pricePerNight"
                  placeholder="Enter price per night"
                  value={roomData.pricePerNight}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

            </div>

            {/* Room Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Description
              </label>

              <textarea
                name="description"
                placeholder="Enter room description"
                value={roomData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none"
              />
            </div>

            {/* Custom Room Amenities */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Amenities
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Enter an amenity (e.g. Free Wi-Fi)"
                  value={amenityInput}
                  onChange={(e) => setAmenityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddAmenity(e);
                    }
                  }}
                  className="flex-1 w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />

                <button
                  type="button"
                  onClick={handleAddAmenity}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all shadow-sm"
                >
                  + Add
                </button>
              </div>

              {/* Display Added Amenities */}
              <div className="flex flex-wrap gap-2 mt-4">
                {roomData.amenities.map((amenity, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-100 px-3 py-2 rounded-lg text-sm"
                  >
                    {amenity}

                    <button
                      type="button"
                      onClick={() => handleRemoveAmenity(amenity)}
                      className="text-blue-500 hover:text-red-600 font-semibold"
                      aria-label={`Remove ${amenity}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <p className="text-xs text-gray-400 mt-3">
                Add amenities one by one. You can remove any amenity before submitting.
              </p>
            </div>

            {/* Room Images Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Room Images
              </label>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-5 hover:border-blue-400 transition">

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {roomData.images.map((image, index) => (
                    <label
                      key={index}
                      className="h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden hover:border-blue-400 hover:bg-blue-50 transition"
                    >
                      {image ? (
                        <img
                          src={URL.createObjectURL(image)}
                          alt={`Room ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-center">
                          <span className="text-2xl text-gray-400">+</span>
                          <p className="text-xs text-gray-400 mt-1">
                            Image {index + 1}
                          </p>
                        </div>
                      )}

                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => handleImageChange(e, index)}
                      />
                    </label>
                  ))}
                </div>

                <p className="text-xs text-gray-400 mt-3">
                  Select up to four images of your room.
                </p>
              </div>
            </div>

            {/* Room Availability */}
            <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">
                  Room Availability
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  Make this room available for customer bookings.
                </p>
              </div>

              <input
                type="checkbox"
                name="isAvailable"
                checked={roomData.isAvailable}
                onChange={handleChange}
                className="w-5 h-5 accent-blue-600 cursor-pointer"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={loading || fetchingHotels || hotelData.length === 0}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Adding Room..." : "Add Room"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddRoom;
