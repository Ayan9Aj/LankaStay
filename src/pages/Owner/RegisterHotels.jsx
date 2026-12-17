
import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-hot-toast";
import { X, Plus, Sparkles } from "lucide-react";

const RegisterHotels = () => {
  const { axios, navigate } = useContext(AppContext);

  // Form state
  const [data, setData] = useState({
    hotelName: "",
    hotelAddress: "",
    rating: "",
    price: "",
    amenities: [],
  });

  const [amenityInput, setAmenityInput] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Add a new hotel amenity
  const handleAddAmenity = () => {
    const newAmenity = amenityInput.trim();

    if (!newAmenity) {
      toast.error("Please enter an amenity.");
      return;
    }

    // Prevent duplicate amenities (case-insensitive)
    const alreadyExists = data.amenities.some(
      (amenity) =>
        amenity.toLowerCase() === newAmenity.toLowerCase()
    );

    if (alreadyExists) {
      toast.error("This amenity has already been added.");
      return;
    }

    setData((prev) => ({
      ...prev,
      amenities: [...prev.amenities, newAmenity],
    }));

    setAmenityInput("");
  };

  // Remove an amenity
  const handleRemoveAmenity = (indexToRemove) => {
    setData((prev) => ({
      ...prev,
      amenities: prev.amenities.filter(
        (_, index) => index !== indexToRemove
      ),
    }));
  };

  // Add amenity when pressing Enter
  const handleAmenityKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddAmenity();
    }
  };

  // Handle hotel image selection
  const handleImageChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // Submit hotel registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (data.amenities.length === 0) {
      toast.error("Please add at least one hotel amenity.");
      return;
    }

    if (!file) {
      toast.error("Please select a hotel image.");
      return;
    }

    const formData = new FormData();

    formData.append("hotelName", data.hotelName);
    formData.append("hotelAddress", data.hotelAddress);
    formData.append("rating", data.rating);
    formData.append("price", data.price);

    // Convert amenities array into a comma-separated string
    // to maintain compatibility with the existing Hotel schema.
    formData.append("amenities", data.amenities.join(", "));

    formData.append("image", file);

    try {
      setLoading(true);

      // API call to register hotel
      const { data: response } = await axios.post(
        "/api/hotel/register",
        formData
      );

      if (response.success) {
        toast.success(response.message);
        navigate("/owner");
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error("Hotel registration error:", error);
      toast.error(
        error.response?.data?.message || "Failed to register hotel."
      );
    } finally {
      setLoading(false);
    }
  };

  // Registration page UI
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-4 md:p-6">

      {/* Page Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-7 mb-7">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Register Hotel
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Add your hotel details and make it available for customers.
        </p>
      </div>

      {/* Hotel Registration Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-8">
        <div className="max-w-3xl mx-auto">

          <h2 className="text-lg font-semibold text-gray-800 mb-6">
            Hotel Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Hotel Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {/* Hotel Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hotel Name
                </label>

                <input
                  type="text"
                  name="hotelName"
                  placeholder="Enter hotel name"
                  value={data.hotelName}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

              {/* Hotel Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Hotel Address
                </label>

                <input
                  type="text"
                  name="hotelAddress"
                  placeholder="Enter hotel address"
                  value={data.hotelAddress}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rating
                </label>

                <input
                  type="number"
                  name="rating"
                  placeholder="Enter hotel rating"
                  value={data.rating}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price per Night (RS.)
                </label>

                <input
                  type="number"
                  name="price"
                  placeholder="Enter price per night"
                  value={data.price}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
            </div>

            {/* Hotel Amenities */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hotel Amenities
              </label>

              {/* Amenity Input */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={amenityInput}
                  onChange={(e) => setAmenityInput(e.target.value)}
                  onKeyDown={handleAmenityKeyDown}
                  placeholder="Enter an amenity (e.g. Free Wi-Fi)"
                  className="flex-1 min-w-0 border border-gray-200 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />

                <button
                  type="button"
                  onClick={handleAddAmenity}
                  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all shadow-sm"
                >
                  <Plus size={18} />
                  Add
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Add amenities one by one. You can remove any amenity before submitting.
              </p>

              {/* Added Amenities */}
              {data.amenities.length > 0 && (
                <div className="mt-4 p-4 bg-blue-50/60 border border-blue-100 rounded-xl">

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles size={16} className="text-blue-600" />

                      <span className="text-sm font-semibold text-gray-700">
                        Added Amenities
                      </span>
                    </div>

                    <span className="text-xs font-medium text-blue-600 bg-blue-100 px-2.5 py-1 rounded-full">
                      {data.amenities.length} Added
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {data.amenities.map((amenity, index) => (
                      <span
                        key={`${amenity}-${index}`}
                        className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-blue-200 text-blue-700 text-sm font-medium rounded-lg shadow-sm"
                      >
                        {amenity}

                        <button
                          type="button"
                          onClick={() => handleRemoveAmenity(index)}
                          aria-label={`Remove ${amenity}`}
                          className="flex items-center justify-center w-5 h-5 rounded-full text-gray-400 hover:bg-red-100 hover:text-red-600 transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Hotel Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hotel Image
              </label>

              <div className="border-2 border-dashed border-gray-300 rounded-xl p-5 hover:border-blue-400 transition">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-600 file:font-medium hover:file:bg-blue-100 cursor-pointer"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Select an image of your hotel.
                </p>

                {preview && (
                  <div className="mt-5">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Image Preview
                    </p>

                    <img
                      src={preview}
                      alt="Hotel preview"
                      className="w-full max-w-sm h-52 object-cover rounded-lg border border-gray-200"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Registering..." : "Register Hotel"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterHotels;
