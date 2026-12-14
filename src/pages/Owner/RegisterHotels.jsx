// Import React hooks, AppContext for navigation/state, and toast for notifications
import { useState, useContext } from "react";
import { AppContext } from "../../context/AppContext";
import {toast} from "react-hot-toast";

const RegisterHotels = () => {
  // Access navigate and setHotelData from AppContext
  const { navigate, setHotelData } = useContext(AppContext);

  // 1. State to store all input field values of the hotel registration form
  const[axios]=useContext(AppContext);
  const [data, setData] = useState({
    hotelName: "",
    hotelAddress: "",
    rating: "",
    price: "",
    amenities: "",
    image: null,
  });

  // Separate states to store the selected image file and its preview URL
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  // 2. Function to update form state when text, textarea, or number inputs change
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // 3. Function to save the selected image file and generate an instant preview URL in the browser
  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setData({ ...data, image: selectedFile });
    if (selectedFile) {
      const imageUrl = URL.createObjectURL(selectedFile);
      setPreview(imageUrl);
    }
  };

  // 4. Function to handle form submission, update hotel list, show toast notification, and redirect
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if an image file has been selected before submitting
    if (!file) {
      toast.error("Please select a hotel image");
      return;
    }

    // Create a FormData object to send both text fields and the image file to the backend API
    const formData = new FormData();
    formData.append("hotelName", data.hotelName);
    formData.append("hotelAddress", data.hotelAddress);
    formData.append("rating", data.rating);
    formData.append("price", data.price);
    formData.append("amenities", data.amenities);
    formData.append("image", file);

    try{
      const {data}=await axios.post("/api/hotel/register",formData);
      
      if(data.success){
        toast.success(data.message);
        navigate("/owner");
      }else{
        toast.error(data.message);
      }

    }catch(error){
      toast.error(error.message);

    }
  
    

    // Add the newly registered hotel to hotelData state if setHotelData is available in AppContext
    if (setHotelData) {
      const newHotel = {
        id: Date.now(),
        name: data.hotelName,
        address: data.hotelAddress,
        ownerName: "Owner",
        contactNumber: "+1 (555) 000-0000",
        rating: Number(data.rating),
        price: `$${data.price}`,
        amenities: data.amenities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        image: preview,
      };
      setHotelData((prev) => [...prev, newHotel]);
    }

    // Show success notification and redirect back to the owner dashboard
    toast.success("Hotel registered successfully!");
    navigate("/owner");
  };

  return (
    // Main page container
    <div className="py-10 flex flex-col justify-between bg-white">
      {/* Main Hotel Registration Form */}
      <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
        {/* 5. Hotel Image Upload & Preview Section */}
        <div>
          <p className="text-base font-medium">Hotel Image</p>
          <div className="w-full my-4">
            {/* Display a small preview thumbnail above when an image is selected */}
            {preview && (
              <div className="mb-3 flex justify-center">
                <img
                  src={preview}
                  alt="Hotel Preview"
                  className="w-24 h-24 object-cover rounded shadow"
                />
              </div>
            )}

            {/* File Upload Input: accepts image files only */}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
            />
          </div>
        </div>

        {/* 6. Hotel Name Text Input */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="hotel-name">
            Hotel Name
          </label>
          <input
            id="hotel-name"
            type="text"
            name="hotelName"
            value={data.hotelName}
            onChange={handleChange}
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          />
        </div>

        {/* 7. Hotel Address Textarea */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="hotel-address">
            Hotel Address
          </label>
          <textarea
            id="hotel-address"
            name="hotelAddress"
            value={data.hotelAddress}
            onChange={handleChange}
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
            required
          ></textarea>
        </div>

        {/* 8. Hotel Rating Number Input */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="rating">
              Rating
            </label>
            <input
              id="rating"
              type="number"
              name="rating"
              value={data.rating}
              onChange={handleChange}
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>

        {/* 9. Price Per Night Number Input */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="price">
              Price
            </label>
            <input
              id="price"
              type="number"
              name="price"
              value={data.price}
              onChange={handleChange}
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>

        {/* 10. Hotel Amenities Text Input (e.g., Free WiFi, Pool, Parking) */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="amenities">
              Hotel Amenities
            </label>
            <input
              id="amenities"
              type="text"
              name="amenities"
              value={data.amenities}
              onChange={handleChange}
              placeholder="Type here"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>

        {/* 11. Submit Button */}
        <button
          type="submit"
          className="px-8 py-2.5 bg-primary text-white font-medium rounded cursor-pointer"
        >
          Register Hotel
        </button>
      </form>
    </div>
  );
};

export default RegisterHotels;