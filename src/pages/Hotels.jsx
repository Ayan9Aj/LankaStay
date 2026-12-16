
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useLocation } from "react-router-dom";
import { motion } from "motion/react";

const Hotels = () => {
  const { hotelData } = useContext(AppContext);
  const location = useLocation();

  const destination = location.state?.destination || "";

  const hotels = Array.isArray(hotelData) ? hotelData : [];

  const filteredHotels = hotels.filter((hotel) => {
    const name = hotel.hotelName || hotel.name || "";
    const address = hotel.hotelAddress || hotel.address || "";

    return (
      name.toLowerCase().includes(destination.toLowerCase()) ||
      address.toLowerCase().includes(destination.toLowerCase())
    );
  });

  return (
    <div className="pt-28 px-4 md:px-16 lg:px-24">
      <h1 className="text-3xl font-semibold mb-4">
        Available Hotels
      </h1>

      <div className="flex flex-wrap gap-6">
        {filteredHotels.length > 0 ? (
          filteredHotels.map((hotel, index) => (
            <motion.div
              key={hotel._id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="border rounded-lg overflow-hidden w-72"
            >
              <img
                src={
                  hotel.image
                    ? `http://localhost:5000/images/${hotel.image}`
                    : "/placeholder.png"
                }
                alt={hotel.hotelName || hotel.name || "Hotel"}
                className="w-full h-48 object-cover"
              />

              <div className="p-4">
                <h2 className="text-xl font-semibold">
                  {hotel.hotelName || hotel.name}
                </h2>

                <p className="text-sm text-gray-500">
                  {hotel.hotelAddress || hotel.address}
                </p>

                <p className="mt-2 font-medium">
                  ${hotel.price}
                </p>
              </div>
            </motion.div>
          ))
        ) : (
          <p>No hotels found.</p>
        )}
      </div>
    </div>
  );
};

export default Hotels;
