
import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { hotelsData,roomsData } from "../assets/assets";
import axios from "axios";

// Ensures cookies are sent with requests for authentication.
axios.defaults.withCredentials = true; 
// Sets the base URL for API requests.
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL; 
// Creates a shared context for application data.
export const AppContext = createContext();

// Manages and shares common data across all components.
const AppContextProvider = ({ children }) => {
  const navigate = useNavigate(); // Handles navigation between pages.

  const [user, setUser] = useState(null); // Stores logged-in user information.
  const [owner, setOwner] = useState(null); // Stores hotel owner information.
  const [hotelData, setHotelData] = useState([]); // Stores hotel data fetched from backend.
  const [roomData, setRoomsData] = useState([]); // Stores room data from assets.

  // Fetches all hotels from the backend API.
  const fetchHotelsData = async () => {
    try {
      const response = await axios.get("/api/hotel/get-all", {
        withCredentials: true,
      });

      console.log("FULL HOTEL RESPONSE:", response);
      console.log("HOTEL RESPONSE DATA:", response.data);

      if (response.data.success) {
        setHotelData(response.data.hotels || []);
      } else {
        console.error("Hotel fetching failed:", response.data);
      }
    } catch (error) {
      console.error("HOTEL API ERROR:", error);
      console.error("ERROR RESPONSE:", error.response?.data);
      console.error("STATUS CODE:", error.response?.status);
    }
  };

  // Loads predefined room data from the assets file.
  const fetchRoomsData = () => {
    setRoomsData(roomsData);
  };

  // Fetches hotel and room data when the provider loads.
  useEffect(() => {
    fetchHotelsData();
    fetchRoomsData();
  }, []);

  // Makes shared data and functions available to other components.
  const value = {
    navigate,
    user,
    setUser,
    owner,
    setOwner,
    hotelData,
    roomData,
    axios,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Exports the context provider for use in the application.
export default AppContextProvider;
