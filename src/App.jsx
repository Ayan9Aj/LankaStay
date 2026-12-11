import { useContext } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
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
  const ownerPath = useLocation().pathname.includes("owner");
  const { owner } = useContext(AppContext);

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

        {/* Route for the hotel owner section */}
        <Route path="/owner" element={owner ? <OwnerLayout /> : <Login />}>
          <Route index element={owner ? <AllHotels /> : <Login />} />
          <Route
            path="register-hotel"
            element={owner ? <RegisterHotels /> : <Login />}
          />
          <Route path="rooms" element={owner ? <AllRooms /> : <Login />} />
          <Route path="add-room" element={owner ? <AddRoom /> : <Login />} />
          <Route path="bookings" element={owner ? <Bookings /> : <Login />} />
        </Route>
      </Routes>

      {!ownerPath && <Footer />}
    </div>
  );
};

export default App;