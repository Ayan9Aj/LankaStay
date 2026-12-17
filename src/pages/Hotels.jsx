
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, Star, ArrowUpRight } from "lucide-react";

const Hotels = () => {
  // Access hotel data from the global application context
  const { hotelData } = useContext(AppContext);

  // Get the destination passed from the previous page
  const location = useLocation();
  const destination = location.state?.destination || "";

  // Ensure hotelData is an array before filtering
  const hotels = Array.isArray(hotelData) ? hotelData : [];

  // Filter hotels based on the searched hotel name or address
  const filteredHotels = hotels.filter((hotel) => {
    const name = hotel.hotelName || hotel.name || "";
    const address = hotel.hotelAddress || hotel.address || "";

    return (
      name.toLowerCase().includes(destination.toLowerCase()) ||
      address.toLowerCase().includes(destination.toLowerCase())
    );
  });

  return (
    // Main page container
    <div className="min-h-screen bg-slate-50 pt-28 pb-16 px-4 md:px-10 lg:px-20">

      {/* Page heading and introduction */}
      <div className="max-w-7xl mx-auto mb-10">
        <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">
          Find your perfect stay
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Available Hotels
        </h1>

        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Discover comfortable stays and explore your next destination.
        </p>

        <div className="w-16 h-1 bg-blue-600 rounded-full mt-5" />
      </div>

      {/* Display filtered hotels or the empty-results message */}
      <div className="max-w-7xl mx-auto">
        {filteredHotels.length > 0 ? (

          /* Hotel cards grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredHotels.map((hotel, index) => (
              // Individual hotel card with entrance animation
              <motion.div
                key={hotel._id || index}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.07 }}
                className="group relative h-80 rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >

                {/* Hotel image with fallback if the image is unavailable */}
                <img
                  src={
                    hotel.image
                      ? `http://localhost:4000/images/${hotel.image}`
                      : "/placeholder.png"
                  }
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = "/placeholder.png";
                  }}
                  alt={hotel.hotelName || hotel.name || "Hotel"}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />

                {/* Dark gradient overlay shown when hovering over the card */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Hotel details displayed on hover, and always visible on small screens */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 max-sm:opacity-100 max-sm:translate-y-0">

                  {/* Hotel category label and navigation-style icon */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Featured Stay
                    </span>
                    <ArrowUpRight size={20} />
                  </div>

                  {/* Hotel name */}
                  <h2 className="text-xl font-bold mb-2">
                    {hotel.hotelName || hotel.name}
                  </h2>

                  {/* Hotel address */}
                  <p className="text-sm text-gray-200 flex items-start gap-2 mb-4">
                    <MapPin size={16} className="shrink-0 mt-0.5" />
                    <span>{hotel.hotelAddress || hotel.address}</span>
                  </p>

                  {/* Hotel price and rating information */}
                  <div className="flex items-center justify-between border-t border-white/30 pt-3">

                    {/* Starting price per night */}
                    <div>
                      <p className="text-xs text-gray-300">Starting from</p>
                      <p className="text-xl font-bold">
                        ₹{hotel.price}
                        <span className="text-xs font-normal text-gray-300">
                          {" "}/ night
                        </span>
                      </p>
                    </div>

                    {/* Hotel rating inside the hover overlay */}
                    {hotel.rating && (
                      <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2.5 py-1.5 rounded-lg">
                        <Star
                          size={15}
                          className="text-yellow-400 fill-yellow-400"
                        />
                        <span className="text-sm font-semibold">
                          {hotel.rating}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Rating badge visible before hovering on larger screens */}
                {hotel.rating && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-white/95 backdrop-blur-sm text-gray-800 px-2.5 py-1.5 rounded-lg text-xs font-semibold shadow-sm group-hover:opacity-0 transition-opacity duration-300 max-sm:opacity-0">
                    <Star
                      size={14}
                      className="text-yellow-500 fill-yellow-500"
                    />
                    {hotel.rating}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : (

          /* Message displayed when no matching hotels are found */
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-20 px-5">
            <MapPin size={42} className="text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold text-gray-800">
              No Hotels Found
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              We couldn't find any hotels matching your destination.
              Try searching for another location.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Hotels;
