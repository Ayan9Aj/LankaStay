
import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { toast } from "react-hot-toast";
import axios from "axios";

const RegisterHotels = () => {
  const { navigate } = useContext(AppContext);

  const [data, setData] = useState({
    hotelName: "",
    hotelAddress: "",
    rating: "",
    price: "",
    amenities: "",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const selectedFile = e.target.files?.[0];

    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select a hotel image.");
      return;
    }

    const formData = new FormData();

    formData.append("hotelName", data.hotelName);
    formData.append("hotelAddress", data.hotelAddress);
    formData.append("rating", data.rating);
    formData.append("price", data.price);
    formData.append("amenities", data.amenities);
    formData.append("image", file);

    try {
      setLoading(true);

      const response = await axios.post(
        "/api/hotel/register",
        formData,
        {
          withCredentials: true,
        }
      );

      const responseData = response.data;

      if (responseData.success) {
        toast.success(responseData.message);
        navigate("/owner");
      } else {
        toast.error(responseData.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        Register Hotel
      </h1>

      <form onSubmit={handleSubmit} className="max-w-lg space-y-4">
        <input
          type="text"
          name="hotelName"
          placeholder="Hotel Name"
          value={data.hotelName}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="hotelAddress"
          placeholder="Hotel Address"
          value={data.hotelAddress}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="number"
          name="rating"
          placeholder="Rating"
          value={data.rating}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={data.price}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <textarea
          name="amenities"
          placeholder="Amenities"
          value={data.amenities}
          onChange={handleChange}
          required
          className="w-full border p-3 rounded"
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required
          className="w-full"
        />

        {preview && (
          <img
            src={preview}
            alt="Hotel preview"
            className="w-48 h-32 object-cover rounded"
          />
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register Hotel"}
        </button>
      </form>
    </div>
  );
};

export default RegisterHotels;
