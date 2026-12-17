
import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import axios from "axios";

// Ensures cookies are sent with requests for authentication.
axios.defaults.withCredentials = true;

// Sets the base URL for API requests.
axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

// Creates a shared context for application data.
export const AppContext = createContext();

// Manages and shares common data across all components.
const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [owner, setOwner] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const [hotelData, setHotelData] = useState([]);

  // Owner Dashboard rooms.
  const [roomData, setRoomData] = useState([]);

  // Public rooms for Home and customer-facing pages.
  const [publicRoomData, setPublicRoomData] = useState([]);
  const [publicRoomsLoading, setPublicRoomsLoading] = useState(true);

  // Checks whether a user or owner is already logged in.
  const checkuserLoggedIn = async () => {
    try {
      const { data } = await axios.get("/api/user/is-auth");

      if (data.success && data.user) {
        if (data.user.role === "owner") {
          setOwner(data.user);
          setUser(null);
        } else if (data.user.role === "user") {
          setUser(data.user);
          setOwner(null);
        } else {
          setUser(null);
          setOwner(null);
        }
      } else {
        setUser(null);
        setOwner(null);
      }
    } catch (error) {
      if (error.response?.status !== 401) {
        console.error("Authentication check failed:", error);
      }

      setUser(null);
      setOwner(null);
    } finally {
      setAuthLoading(false);
    }
  };

  // Fetches all hotels from the backend API.
  const fetchHotelsData = async () => {
    try {
      const { data } = await axios.get("/api/hotel/get-all");

      if (data.success) {
        setHotelData(data.hotels || []);
      } else {
        console.error("Hotel fetching failed:", data);
      }
    } catch (error) {
      console.error("Hotel API error:", error);
    }
  };

  // Fetches all publicly available rooms for customers.
  const fetchPublicRooms = async () => {
    try {
      setPublicRoomsLoading(true);

      const { data } = await axios.get("/api/room/get-all");

      if (data.success) {
        setPublicRoomData(data.rooms || []);
      } else {
        setPublicRoomData([]);
        toast.error(data.message || "Unable to fetch rooms");
      }
    } catch (error) {
      console.error("Fetch public rooms error:", error);
      setPublicRoomData([]);
      toast.error(
        error.response?.data?.message || "Failed to load rooms"
      );
    } finally {
      setPublicRoomsLoading(false);
    }
  };

  // Fetches only rooms registered by the logged-in owner.
  const fetchOwnerRooms = async () => {
    try {
      const { data } = await axios.get("/api/room/get");

      if (data.success) {
        setRoomData(data.rooms || []);
      } else {
        setRoomData([]);
        console.error("Owner room fetching failed:", data);
      }
    } catch (error) {
      console.error("Fetch owner rooms error:", error);
      setRoomData([]);
    }
  };

  // Checks authentication and fetches public data.
  useEffect(() => {
    checkuserLoggedIn();
    fetchHotelsData();
    fetchPublicRooms();
  }, []);

  // Fetches owner rooms after authentication is completed.
  useEffect(() => {
    if (authLoading) return;

    if (owner) {
      fetchOwnerRooms();
    } else {
      setRoomData([]);
    }
  }, [authLoading, owner]);

  // Makes shared data and functions available to other components.
  const value = {
    navigate,
    user,
    setUser,
    owner,
    setOwner,
    authLoading,
    hotelData,
    roomData,
    publicRoomData,
    publicRoomsLoading,
    axios,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Exports the context provider.
export default AppContextProvider;
