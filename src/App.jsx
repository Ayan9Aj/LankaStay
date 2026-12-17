
import { useContext } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import Rooms from "./pages/Rooms";
import SingleRoom from "./pages/SingleRoom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import About from "./pages/About";
import MyBookings from "./pages/MyBookings";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import { Toaster } from "react-hot-toast";
import { AppContext } from "./context/AppContext";

import OwnerLayout from "./pages/Owner/OwnerLayout";
import AllHotels from "./pages/Owner/AllHotels";
import AllRooms from "./pages/Owner/AllRooms";
import RegisterHotels from "./pages/Owner/RegisterHotels";
import AddRoom from "./pages/Owner/AddRoom";
import Bookings from "./pages/Owner/Bookings";

const App = () => {
  const location = useLocation();
  const ownerPath = location.pathname.includes("owner");

  const { owner, authLoading } = useContext(AppContext);

  // Wait until authentication check is completed.
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Checking authentication...</p>
      </div>
    );
  }

  return (
    <div className="w-full mx-auto">
      <Toaster />

      {!ownerPath && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/room/:id" element={<SingleRoom />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/my-bookings" element={<MyBookings />} />

        {/* Protected owner routes */}
        <Route
          path="/owner"
          element={
            owner ? <OwnerLayout /> : <Navigate to="/login" replace />
          }
        >
          <Route index element={<AllHotels />} />
          <Route path="register-hotel" element={<RegisterHotels />} />
          <Route path="rooms" element={<AllRooms />} />
          <Route path="add-room" element={<AddRoom />} />
          <Route path="bookings" element={<Bookings />} />
        </Route>
      </Routes>

      {!ownerPath && <Footer />}
    </div>
  );
};

export default App;
