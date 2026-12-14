import { useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { AppContext } from '../context/AppContext'
import { motion } from "motion/react";

const Hotels = () => {
  const {hotelData} = useContext(AppContext);
  const location = useLocation();
  const destination = location.state?.destination || "";

  // Filter hotels based on searched location (address or hotel name)
  const filteredHotels = destination.trim()
    ? hotelData.filter(
        (item) =>
          item.address?.toLowerCase().includes(destination.trim().toLowerCase()) ||
          item.name?.toLowerCase().includes(destination.trim().toLowerCase())
      )
    : hotelData;

  return (
    <div className="py-24 max-w-7xl mx-auto">
      <h1 className="text-3xl font-semibold text-heading my-8 px-2 text-center">
        {destination.trim() ? `Hotels in "${destination}"` : "All Hotels"}
      </h1>
<<<<<<< HEAD
      {filteredHotels.length === 0 ? (
        <p className="text-center text-gray-500 mt-8">
          No hotels found for "{destination}".
        </p>
      ) : (
        <div
        //this div className contains the animation set for showing the hotels in the home page 
        className="flex flex-wrap items-center justify-center mt-12 gap-4 max-w-5xl mx-auto">
          {filteredHotels.map((item, index) => (
            //filteredHotels Maps through the filtered hotel array to display each hotel's information
            <motion.div
              //this motion is used to animate the hotel images in the homepage
              key={index}
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
              className="relative group rounded-lg overflow-hidden cursor-pointer"
            >
              <img
                // Displays the image of the current hotel.
                src={item.image}
                alt=""
                className="size-56 object-cover object-top"
              />
              <div
              //This div creates a hover overlay on each hotel image
                className="absolute inset-0 flex flex-col justify-end p-4 
              text-white bg-black/50 opacity-0 group-hover:opacity-100 
              transition-all duration-100"
              >
                <h1 
                //displays the hotel name
                className="text-lg font-medium">{item.name}</h1>
                <p
                //displays the address
                className="text-sm">{item.address}</p>
                <h1
                //displays the price 
                className="text-lg font-medium">{item.price}</h1>
              </div>
            </motion.div>
          ))}
        </div>
      )}
=======
      <div
      //this div className contains the animation set for showing the hotels in the home page 
      className="flex flex-wrap items-center justify-center mt-12 gap-4 max-w-5xl mx-auto">
        {hotelData.map((item, index) => (
          //hotelData Maps through the hotelData array to display each hotel's information
          <motion.div
            //this motion is used to animate the hotel images in the homepage
            key={index}
            animate={{ y: [0, -30, 0] }}
            transition={{ duration: 2, ease: "easeInOut", repeat: Infinity }}
            className="relative group rounded-lg overflow-hidden cursor-pointer"
          >
            <img
              // Displays the image of the current hotel.
              src={`http://localhost:4000/images/${item.image}`}
              alt=""
              className="size-56 object-cover object-top"
            />
            <div
            //This div creates a hover overlay on each hotel image
              className="absolute inset-0 flex flex-col justify-end p-4 
            text-white bg-black/50 opacity-0 group-hover:opacity-100 
            transition-all duration-100"
            >
              <h1 
              //displays the hotel name
              className="text-lg font-medium">{item.hotelName}</h1>
              <p
              //displays the address
              className="text-sm">{item.hotelAddress}</p>
              <h1
              //displays the price 
              className="text-lg font-medium">${item.price}</h1>
            </div>
          </motion.div>
        ))}
      </div>
>>>>>>> 134b829 (passing data)
    </div>
  )
}

export default Hotels