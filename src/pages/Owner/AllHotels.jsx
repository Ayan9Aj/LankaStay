
import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { toast } from "react-hot-toast";
import axios from "axios";

const AllHotels = () => {
  const { navigate } = useContext(AppContext);

  const [hotelData, setHotelData] = useState([]);

  const fetchOwnerHotels = async () => {
    try {
      const { data } = await axios.get("/api/hotel/get", {
        withCredentials: true,
      });

      if (data.success) {
        setHotelData(data.hotels);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };

  useEffect(() => {
    fetchOwnerHotels();
  }, []);

  const deleteHotel = async (id) => {
    try {
      const { data } = await axios.delete(
        `/api/hotel/delete/${id}`,
        { withCredentials: true }
      );

      if (data.success) {
        toast.success(data.message);
        fetchOwnerHotels();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message
      );
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">
        All Hotels
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotelData.map((hotel, index) => (
          <motion.div
            key={hotel._id || index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border rounded-lg overflow-hidden shadow-sm"
          >
            <img
              src={`http://localhost:5000/images/${hotel.image}`}
              alt={hotel.hotelName || "Hotel"}
              className="w-full h-48 object-cover"
            />

            <div className="p-4">
              <h2 className="text-xl font-semibold">
                {hotel.hotelName}
              </h2>

              <p className="text-gray-500">
                {hotel.hotelAddress}
              </p>

              <p className="mt-2">
                Price: ${hotel.price}
              </p>

              <p className="mt-2">
                Rating: <Star className="inline w-4 h-4" />{" "}
                {hotel.rating}
              </p>

              <button
                onClick={() => deleteHotel(hotel._id)}
                className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
              >
                Delete Hotel
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AllHotels;
