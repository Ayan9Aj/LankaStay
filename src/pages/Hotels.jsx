
import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { motion } from "motion/react";

const Hotels = () => {
  const { hotelData } = useContext(AppContext);
  const location = useLocation();

  const destination = location.state?.destination || "";

  // Filter hotels based on destination
  const filteredHotels = destination.trim()
    ? hotelData.filter((item) => {
        const hotelName = item.hotelName || item.name || "";
        const hotelAddress = item.hotelAddress || item.address || "";

        return (
          hotelAddress.toLowerCase().includes(destination.trim().toLowerCase()) ||
          hotelName.toLowerCase().includes(destination.trim().toLowerCase())
        );
      })
    : hotelData;

  return (
    <div className="py-24 max-w-7xl mx-auto px-4">

      {/* Page Heading */}
      <h1 className="text-3xl font-semibold text-heading my-8 text-center">
        {destination.trim()
          ? `Hotels in "${destination}"`
          : "All Hotels"}
      </h1>

      {/* No Hotels Found */}
      {filteredHotels.length === 0 ? (
        <p className="text-center text-gray-500 mt-8">
          {destination.trim()
            ? `No hotels found for "${destination}".`
            : "No hotels available."}
        </p>
      ) : (

        /* Display Hotels */
        <div className="flex flex-wrap items-center justify-center mt-12 gap-6 max-w-5xl mx-auto">

          {filteredHotels.map((item, index) => {

            const hotelName = item.hotelName || item.name || "Hotel";
            const hotelAddress = item.hotelAddress || item.address || "Address unavailable";

            const imageUrl = item.image?.startsWith("http")
              ? item.image
              : `http://localhost:4000/images/${item.image}`;

            return (
              <motion.div
                key={item._id || index}
                animate={{ y: [0, -15, 0] }}
                transition={{
                  duration: 2,
                  ease: "easeInOut",
                  repeat: Infinity,
                }}
                className="relative group rounded-lg overflow-hidden cursor-pointer"
              >

                {/* Hotel Image */}
                <img
                  src={imageUrl}
                  alt={hotelName}
                  className="size-56 object-cover object-top"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">

                  <h2 className="text-lg font-medium">
                    {hotelName}
                  </h2>

                  <p className="text-sm">
                    {hotelAddress}
                  </p>

                  <p className="text-lg font-medium">
                    ${item.price}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>
      )}

    </div>
  );
};

export default Hotels;
