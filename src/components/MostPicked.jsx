
import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { motion } from "motion/react";

const MostPicked = () => {
  // Access hotel data from the global application context
  const { hotelData } = useContext(AppContext);

  return (
    // Main section container
    <section className="py-16 px-4 md:px-8 lg:px-12 bg-white">

      {/* Section heading and description */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">
          Guest Favorites
        </p>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
          Most Picked Hotels
        </h1>

        <p className="text-gray-500 text-sm md:text-base mt-3 leading-relaxed">
          Explore our top-rated hotels, loved by guests for their comfort,
          beautiful locations and memorable experiences.
        </p>

        {/* Decorative heading underline */}
        <div className="w-16 h-1 bg-blue-600 rounded-full mx-auto mt-5" />
      </div>

      {/* Hotel cards container */}
      <div className="flex flex-wrap items-center justify-center gap-6 max-w-7xl mx-auto">

        {/* Display hotel cards using data from AppContext */}
        {hotelData?.map((item, index) => (

          // Individual hotel card with floating animation
          <motion.div
            key={item._id || index}
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              delay: index * 0.15,
            }}
            className="relative group w-full sm:w-64 h-72 rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-2xl transition-shadow duration-300"
          >

            {/* Display hotel image */}
            <img
              src={`http://localhost:4000/images/${item.image}`}
              alt={item.hotelName || "Hotel"}
              className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
            />

            {/* Dark gradient overlay shown when hovering over the card */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Hotel details displayed when hovering over the card */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 max-sm:opacity-100 max-sm:translate-y-0">

              {/* Hotel name */}
              <h2 className="text-xl font-bold mb-2">
                {item.hotelName || "Hotel"}
              </h2>

              {/* Hotel address */}
              <p className="text-sm text-gray-200 mb-4 line-clamp-2">
                {item.hotelAddress || "Location unavailable"}
              </p>

              {/* Hotel starting price */}
              <div className="border-t border-white/30 pt-3">
                <p className="text-xs text-gray-300">
                  Starting from
                </p>

                <h3 className="text-2xl font-bold">
                  ₹{item.price}
                  <span className="text-xs font-normal text-gray-300">
                    {" "}/ night
                  </span>
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Message displayed when no hotel data is available */}
      {(!hotelData || hotelData.length === 0) && (
        <p className="text-center text-gray-500 mt-10">
          No hotels available at the moment.
        </p>
      )}
    </section>
  );
};

export default MostPicked;
