"use client";

import Link from "next/link";
import { useGetBookingQuery, useDeleteBookingMutation } from "../bookingRedux/bookingApi";
import ProtectedPage from "../protectedPage";
import { useSelector, useDispatch } from "react-redux";
import { LogOut } from "lucide-react";
import { logOut } from "../authRedux/authSlice";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

const ClientDate = dynamic(() => import("./createBooking/clientDate"), { ssr: false });

const BookingService = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [bookingDelete] = useDeleteBookingMutation();

  const { data, isLoading, isError } = useGetBookingQuery();
  const user = useSelector((state) => state.auth.user);
  console.log(data)

  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("All");

  // ✅ Mounted guard
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  if (isLoading) return <p>Loading bookings...</p>;
  if (isError) return <p>There was an error fetching bookings.</p>;
  if (!user) return <p className="text-center text-gray-500">Loading user...</p>;
const role = user?.role?.toLowerCase().trim();

 const bookings =
  role === "customer"
    ? data?.bookings?.filter((booking) => booking.user._id === user._id) || []
    : role === "admin"
    ? data?.bookings || []
    : role === "serviceprovider"
    ? data?.bookings?.filter((booking) => {
        const provider = booking?.service?.provider;
        return provider === user._id || provider?._id === user._id;
      }) || []
    : [];


  const statuses = bookings.length
    ? ["All", ...new Set(bookings.map((b) => b.status))]
    : ["All"];

  const filteredBookings = bookings.filter((booking) => {
    const matchNames = booking?.user?.name
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchStatus = status === "All" || booking.status === status;
    return matchNames && matchStatus;
  });
console.log(filteredBookings)
  const handleLogout = () => {
    dispatch(logOut());
    router.push("/register");
  };

  const deleteBooking = async (id) => {
    try {
      await bookingDelete(id).unwrap();
      alert("Booking deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <ProtectedPage>
      <div className="min-h-screen bg-[#fdfbf9] px-6 py-10">
        <h1 className="text-3xl font-bold text-center mb-8 text-[#3b3a36]">
          My Bookings 📖
        </h1>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          <input
            type="text"
            placeholder="Search Users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/3 border border-[#e6d5c3] rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#c59a6d] bg-white"
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-[#e6d5c3] p-2 rounded-lg bg-white focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
          >
            {statuses.map((cat, index) => (
              <option key={index} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button
            className="flex items-center gap-2 bg-[#c59a6d] text-white py-2 px-4 rounded-xl shadow hover:bg-[#b3885c] transition"
            onClick={handleLogout}
          >
            <LogOut size={18} /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => {
              const canEdit =
                (user?.role === "customer"  && booking.user._id === user._id) ||
                  booking.service?.provider === user?._id;
                user?.role === "admin";


              return (
                <div
                  key={booking._id}
                  className="bg-white shadow-md rounded-2xl p-6 border border-[#e6d5c3] hover:shadow-lg transition"
                >
                  <h2 className="text-lg font-semibold text-[#3b3a36] mb-3">
                    {booking?.service?.title || "No Service"}
                  </h2>

                  <div className="space-y-2 text-sm text-[#4a4845]">
                    <p>
                      <span className="font-medium">User:</span>{" "}
                      {booking?.user?.name}
                    </p>
                    <p>
                      <span className="font-medium">Date:</span>{" "}
                      <ClientDate date={booking.bookingDate} />
                    </p>
                    <p>
                      <span className="font-medium">Time:</span>{" "}
                      {booking.bookingTime}
                    </p>
                    <p>
                      <span className="font-medium">Address:</span>{" "}
                      {booking.address}
                    </p>
                    <p>
                      <span className="font-medium">Notes:</span>{" "}
                      {booking.notes}
                    </p>
                    <p>
                      <span className="font-medium">Created At:</span>{" "}
                      <ClientDate date={booking.createdAt} />
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#f7e8d9] text-[#8b6f47]">
                      {booking.status}
                    </span>

                    {canEdit && (
                      <div className="flex space-x-2">
                        <Link
                          href={`/bookingService/${booking._id}/edit`}
                          className="px-3 py-1 text-xs font-medium rounded-md bg-[#c59a6d] text-white hover:bg-[#b3885c] transition"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => deleteBooking(booking._id)}
                          className="px-3 py-1 text-xs font-medium rounded-md bg-[#d9534f] text-white hover:bg-[#c14440] transition"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 col-span-2 text-center">
              No bookings found.
            </p>
          )}
        </div>
      </div>
    </ProtectedPage>
  );
};

export default BookingService;
