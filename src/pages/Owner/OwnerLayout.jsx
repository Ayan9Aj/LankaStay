// Importing icons, React hooks, AppContext, toast notifications, static assets, and React Router utilities
import { Warehouse, CalendarArrowDown } from "lucide-react";
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
import { assets } from "../../assets/assets";
import { Link, Outlet, useLocation } from "react-router-dom";

const OwnerLayout = () => {
  // Custom SVG grid icon used for the Dashboard navigation link
  const dashboardicon = (
    <svg
      className="w-6 h-6"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4 5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Zm16 14a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2ZM4 13a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6Zm16-2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v6Z"
      />
    </svg>
  );

  // Access setOwner from AppContext to handle owner logout state
  const { setOwner } = useContext(AppContext);
  // Get current route path to highlight the active sidebar link
  const location = useLocation();

  // Sidebar navigation links configuration (name, route path, and icon)
  const sidebarLinks = [
    { name: "Dashboard", path: "/owner", icon: dashboardicon },
    { name: "Rooms", path: "/owner/rooms", icon: <Warehouse className="w-6 h-6" /> },
    { name: "Bookings", path: "/owner/bookings", icon: <CalendarArrowDown className="w-6 h-6" /> },
  ];

  // Logs out the owner by resetting owner state and displaying a confirmation toast
  const logout = async () => {
    setOwner(false);
    toast.success("Logout successfully");
  };

  return (
    <>
      {/* Top Navigation Bar: Displays brand logo, owner greeting, and logout button */}
      <div className="flex items-center justify-between px-4 md:px-8 border-b border-gray-300 py-3 bg-white transition-all duration-300">
        <Link to="/owner">
          <img className="h-9" src={assets.logo} alt="Logo" />
        </Link>
        <div className="flex items-center gap-5 text-gray-500">
          <p>Hi! Owner</p>
          <button
            onClick={logout}
            className="border rounded-full text-sm px-4 py-1 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Dashboard Layout: Left sidebar menu and right dynamic content area */}
      <div className="flex">
        {/* Sidebar Navigation: Collapses to icons on mobile and shows labels on medium+ screens */}
        <div className="md:w-64 w-16 border-r min-h-[calc(100vh-65px)] text-base border-gray-300 pt-4 flex flex-col transition-all duration-300">
          {sidebarLinks.map((item, index) => {
            // Check if the current URL matches the link path for active styling
            const isActive = location.pathname === item.path;
            return (
              <Link
                to={item.path}
                key={index}
                className={`flex items-center py-3 px-4 gap-3 
                  ${
                    isActive
                      ? "border-r-4 md:border-r-[6px] bg-indigo-500/10 border-indigo-500 text-indigo-500"
                      : "hover:bg-gray-100/90 border-white text-gray-700"
                  }`}
              >
                {item.icon}
                <p className="md:block hidden text-center">{item.name}</p>
              </Link>
            );
          })}
        </div>

        {/* Dynamic Content Area: Renders the active child route component (AllHotels, AllRooms, Bookings, etc.) */}
        <div className="flex-1 p-4 md:p-8">
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default OwnerLayout;