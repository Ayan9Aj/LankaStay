// Import React useState hook, toast notifications, dummy bookingData, and Lucide icons
import { useState } from "react";
import toast from "react-hot-toast";
import { bookingData } from "../../assets/assets";
import {
  MapPin,
  Calendar,
  Users,
  CreditCard,
  CheckCircle,
  Clock,
  XCircle,
  Trash2,
} from "lucide-react";

const Bookings = () => {
  // State to manage the bookings list in the frontend so items can be deleted dynamically
  const [bookings, setBookings] = useState(bookingData);

  // Removes the selected booking from the list by its ID and displays a toast notification
  const handleDelete = (id) => {
    setBookings((prev) => prev.filter((booking) => booking._id !== id));
    toast.success("Booking deleted successfully!");
  };

  // Returns the background color class for the small status indicator dot
  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  // Returns the text and icon color class based on the booking status
  const getStatusTextColor = (status) => {
    switch (status) {
      case "confirmed":
        return "text-green-500";
      case "pending":
        return "text-yellow-500";
      case "cancelled":
        return "text-red-500";
      default:
        return "text-gray-500";
    }
  };

  // Returns the matching Lucide icon component for the booking status
  const getStatusIcon = (status) => {
    switch (status) {
      case "confirmed":
        return CheckCircle;
      case "pending":
        return Clock;
      case "cancelled":
        return XCircle;
      default:
        return Clock;
    }
  };

  return (
    // Main page wrapper with a light gray background and vertical padding
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4">
        {/* 1. Page Header Section: Displays title and subtitle */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">My Bookings</h1>
          <p className="text-gray-600 text-lg">
            Here are your hotel bookings. You can view details and manage your reservation.
          </p>
        </div>

        {/* 2. Bookings Table Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Desktop Table Header (hidden on mobile screens) */}
          <div className="hidden md:grid md:grid-cols-12 bg-gray-50 px-6 py-4 border-b border-gray-200 font-semibold text-gray-700">
            <div className="col-span-4">Hotel & Room</div>
            <div className="col-span-3">Dates</div>
            <div className="col-span-2">Payment</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1">Actions</div>
          </div>

          {/* 3. Bookings List: Maps through bookings state to render each reservation row */}
          <div className="divide-y divide-gray-100">
            {bookings.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                No bookings available. Refresh the page to restore default bookings.
              </div>
            ) : (
              bookings.map((booking) => {
                // Get dynamic icon component for the current booking status
                const StatusIcon = getStatusIcon(booking.status);

                return (
                  <div
                    key={booking._id}
                    className="p-6 hover:bg-gray-50 transition-colors"
                  >
                    {/* 12-column responsive grid layout */}
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:items-center">
                      {/* Column 1: Room thumbnail, hotel name, room type, address, and guest count */}
                      <div className="col-span-1 md:col-span-4">
                        <div className="flex gap-4">
                          <img
                            src={booking.room?.images?.[0] || booking.room?.image?.[0]}
                            alt={booking.room?.roomType}
                            className="w-20 h-16 md:w-24 md:h-20 rounded-lg object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-800 text-lg mb-1">
                              {booking.hotel?.name}
                            </h3>
                            <p className="text-blue-600 font-medium mb-1">
                              {booking.room?.roomType}
                            </p>
                            <div className="flex items-center gap-1 text-gray-500 text-sm mb-1">
                              <MapPin className="w-3 h-3" />
                              <span className="truncate">{booking.hotel?.address}</span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-500 text-sm">
                              <Users className="w-3 h-3" />
                              <span>
                                {booking.guest} Guest
                                {booking.guest > 1 ? "s" : ""}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Formatted check-in and check-out dates */}
                      <div className="col-span-1 md:col-span-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-500">Check-in</p>
                              <p className="font-medium text-gray-800">
                                {new Date(booking.checkInDate).toLocaleDateString(
                                  "en-US",
                                  {
                                    weekday: "short",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-500">Check-out</p>
                              <p className="font-medium text-gray-800">
                                {new Date(booking.checkOutDate).toLocaleDateString(
                                  "en-US",
                                  {
                                    weekday: "short",
                                    month: "short",
                                    day: "numeric",
                                  }
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Column 3: Payment method, total price, and Paid/Unpaid status badge */}
                      <div className="col-span-1 md:col-span-2">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-600">
                              {booking.paymentMethod}
                            </span>
                          </div>
                          <p className="font-bold text-lg text-gray-800">
                            ${booking.totalPrice}
                          </p>
                          <div
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              booking.isPaid
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {booking.isPaid ? "Paid" : "Unpaid"}
                          </div>
                        </div>
                      </div>

                      {/* Column 4: Booking status (Confirmed, Pending, Cancelled) with indicator dot and icon */}
                      <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-3 h-3 rounded-full ${getStatusColor(
                              booking.status
                            )}`}
                          ></div>
                          <StatusIcon
                            className={`w-4 h-4 ${getStatusTextColor(
                              booking.status
                            )}`}
                          />
                          <span
                            className={`font-medium capitalize ${getStatusTextColor(
                              booking.status
                            )}`}
                          >
                            {booking.status}
                          </span>
                        </div>
                      </div>

                      {/* Column 5: Delete booking button (enabled for all bookings including cancelled ones) */}
                      <div className="col-span-1 md:col-span-1">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDelete(booking._id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Booking"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bookings;