// Import React, useContext hook, AppContext, Framer Motion, Lucide icons, and toast notifications
import React, { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import { motion } from "motion/react";
import { MapIcon, Star } from "lucide-react";
import {toast} from "react-hot-toast";

const AllHotels = () => {
  // Access hotelData, setHotelData, and navigate function from AppContext
  const { navigate, axios } = useContext(AppContext);

  const [hotelData, setHotelData] = useState([]);

  const fetchOwnerHotels = async () => {
    try{
      const {data}=await axios.get("/owner/hotel/get");
      if(data.success){
        setHotelData(data.hotels);
      }else{
        toast.error(data.message);
      }

    }catch(error){
      toast.error(data.message);
    }
  };


  useEffect(()=>{
    fetchOwnerHotels();
  },[]);

  const deleteHotel=async(id)=>{

    try{
      const {data}=await axios.delete(`/api/hotel/delete/${id}`)
      if(data.success){
        toast.success(data.message)
        fetchOwnerHotels();
      }else{
        toast.error(data.message);
      }

    }catch(error){
      toast.error(error.message);

    }


  };

  // Removes the selected hotel from the frontend list by its ID and shows a toast notification
  const handleDelete = (id) => {
    setHotelData((prev) => prev.filter((hotel) => hotel.id !== id));
    toast.success("Hotel deleted successfully!");
  };

  return (
    // Main page wrapper with a light blue gradient background and padding
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 1. Top Header Section: Displays title, subtitle, and Register Hotel button */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-center bg-white rounded-2xl shadow-xl p-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Premium Hotels Collection
            </h1>
            <p className="text-gray-600">
              Discover exceptional stays around the world
            </p>
          </div>
          {/* Animated button: navigates to '/owner/register-hotel' on click */}
          <motion.button
            className="bg-primary text-white px-6 py-2 rounded-md cursor-pointer"
            onClick={() => navigate("/owner/register-hotel")}
            whileHover={{ scale: 1.05 }}
            transition={{ ease: "easeInOut", duration: 0.3 }}
          >
            Register Hotel
          </motion.button>
        </div>

        {/* 2. Hotels Table Section: Displays all hotels in a structured table */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Enables horizontal scrolling on smaller screens */}
          <div className="overflow-auto">
            <table className="w-full">
              {/* Table Header: Defines column titles */}
              <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Hotel
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Hotel owner
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Price/Night
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Amenities
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>

              {/* Table Body: Maps through hotelData array to render each hotel row */}
              <tbody className="divide-y divide-gray-100">
                {hotelData.map((hotel, index) => (
                  <tr
                    key={hotel._id}
                    // Alternates row background colors for better readability
                    className={`hover:bg-blue-50 transition-all duration-200 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    {/* Column 1: Hotel image and name */}
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <img
                            src={`http://localhost:4000/images/${hotel.image}`}
                            alt={hotel.hotelname}
                            className="w-20 h-16 rounded-xl object-cover shadow-md"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 transition-colors">
                            {hotel.hotelname}
                          </h3>
                        </div>
                      </div>
                    </td>

                    {/* Column 2: Map icon and hotel address */}
                    <td className="px-6 py-6">
                      <div className="flex items-start space-x-2">
                        <MapIcon className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {hotel.hoteladdress}
                        </span>
                      </div>
                    </td>

                    {/* Column 3: Hotel owner name */}
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {hotel.owner.name}
                        </span>
                      </div>
                    </td>

                    {/* Column 4: Contact number */}
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-600 text-sm leading-relaxed">
                          +91 947749092
                        </span>
                      </div>
                    </td>

                    {/* Column 5: Star icon and hotel rating */}
                    <td className="px-6 py-6">
                      <div className="flex items-center space-x-2">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-gray-600 text-sm leading-relaxed">
                          {hotel.rating}
                        </span>
                      </div>
                    </td>

                    {/* Column 6: Price per night */}
                    <td className="px-6 py-6">
                      <span className="text-2xl font-bold text-pink-600">
                        ${hotel.price}
                      </span>
                    </td>

                    {/* Column 7: Hotel amenities (displays the first 3 items as badges) */}
                    <td className="px-6 py-6">
                      <div className="flex flex-wrap gap-1">
                        {hotel.amenities.split(",").map((amenity, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Column 8: Delete action button */}
                    <td className="px-6 py-6">
                     <button onClick={()=>deleteHotel(hotel._id)}>
                        delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllHotels;