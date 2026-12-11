// Import React hooks, AppContext, and toast notifications
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddRoom = () => {
  // Access hotelData (for dropdown), setRoomsData (to add new room), and navigate from AppContext
  const { hotelData, setRoomsData, navigate } = useContext(AppContext);

  // State to store all room form input values
  const [data, setData] = useState({
    hotel: "",
    roomType: "",
    pricePerNight: "",
    description: "",
    images: [],
    amenities: "",
    isAvailable: true,
  });

  // Handles changes for text, number, select dropdown, and checkbox inputs
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData({
      ...data,
      // Use 'checked' (true/false) for checkboxes and 'value' for other input types
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Handles image upload and updates the specific slot index among the 4 upload boxes
  const handleImageChange = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      const updatedImages = [...data.images];
      updatedImages[index] = file;
      setData({ ...data, images: updatedImages });
    }
  };

  // Handles form submission, validates inputs, adds the new room to state, and redirects
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Filter out empty image slots and ensure at least one image is uploaded
    const uploadedImages = data.images.filter(Boolean);
    if (uploadedImages.length === 0) {
      toast.error("Please upload at least one room image");
      return;
    }

    // Find the selected hotel object from hotelData to attach its name, address, and rating
    const selectedHotel = hotelData.find(
      (item) => String(item.id) === String(data.hotel)
    );
    if (!selectedHotel) {
      toast.error("Please select a hotel");
      return;
    }

    console.log(data);

    // Create a new room object matching the structure expected by AllRooms
    if (setRoomsData) {
      const newRoom = {
        _id: Date.now().toString(),
        hotel: {
          name: selectedHotel.name,
          address: selectedHotel.address,
          rating: selectedHotel.rating,
        },
        roomType: data.roomType,
        pricePerNight: Number(data.pricePerNight),
        description: data.description,
        images: uploadedImages.map((file) => URL.createObjectURL(file)),
        amenities: data.amenities
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        isAvailable: data.isAvailable,
      };
      setRoomsData((prev) => [...prev, newRoom]);
    }

    // Show confirmation toast and navigate back to the rooms list page
    toast.success("Room added successfully!");
    navigate("/owner/rooms");
  };

  return (
    <div className="py-10 flex flex-col justify-between bg-white">
      {/* Main Add Room Form */}
      <form onSubmit={handleSubmit} className="md:p-10 p-4 space-y-5 max-w-lg">
        {/* 1. Room Images Upload & Preview Section (4 upload slots) */}
        <div>
          <p className="text-base font-medium">Room Images</p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <label key={index} htmlFor={`image${index}`}>
                  {/* Hidden file input triggered when clicking the upload box */}
                  <input
                    type="file"
                    accept="image/*"
                    id={`image${index}`}
                    hidden
                    onChange={(e) => handleImageChange(e, index)}
                  />
                  {/* Displays image preview if selected, otherwise shows default upload placeholder */}
                  <img
                    className="max-w-24 rounded-md cursor-pointer"
                    src={
                      data.images[index]
                        ? URL.createObjectURL(data.images[index])
                        : "https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/e-commerce/uploadArea.png"
                    }
                    alt="upload"
                    width={100}
                    height={100}
                  />
                </label>
              ))}
          </div>
        </div>

        {/* 2. Room Type Input (e.g., Single, Double, Deluxe) */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="room-type">
            Room Type
          </label>
          <input
            id="room-type"
            type="text"
            name="roomType"
            value={data.roomType}
            onChange={handleChange}
            placeholder="Type here"
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          />
        </div>

        {/* 3. Room Description Textarea */}
        <div className="flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="room-description">
            Room Description
          </label>
          <textarea
            id="room-description"
            name="description"
            value={data.description}
            onChange={handleChange}
            rows={4}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40 resize-none"
            placeholder="Type here"
          ></textarea>
        </div>

        {/* 4. Select Hotel Dropdown (populated from hotelData in AppContext) */}
        <div className="w-full flex flex-col gap-1 max-w-md">
          <label className="text-base font-medium" htmlFor="hotel">
            Select Hotel
          </label>
          <select
            id="hotel"
            name="hotel"
            value={data.hotel}
            onChange={handleChange}
            className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
            required
          >
            <option value="">Select Hotel</option>
            {hotelData?.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Price Per Night Input */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="price">
              pricePerNight
            </label>
            <input
              id="price"
              type="number"
              name="pricePerNight"
              value={data.pricePerNight}
              onChange={handleChange}
              placeholder="0"
              className="outline-none md:py-2.5 py-2 px-3 rounded border border-gray-500/40"
              required
            />
          </div>
        </div>

        {/* 6. Room Amenities Input (e.g., WiFi, AC, TV) */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium" htmlFor="amenities">
              Room amenities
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

        {/* 7. Room Availability Checkbox */}
        <div className="flex items-center gap-5 flex-wrap">
          <div className="flex-1 flex flex-col gap-1 w-32">
            <label className="text-base font-medium flex items-center cursor-pointer">
              isAvailable
              <input
                type="checkbox"
                name="isAvailable"
                checked={data.isAvailable}
                onChange={handleChange}
                className="outline-none ml-2 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* 8. Submit Button */}
        <button
          type="submit"
          className="px-8 py-2.5 bg-primary text-white font-medium rounded cursor-pointer"
        >
          Add New Room
        </button>
      </form>
    </div>
  );
};

export default AddRoom;