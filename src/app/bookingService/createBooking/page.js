"use client";

import { useAddBookingMutation } from "@/app/bookingRedux/bookingApi";
import { useGetServiceQuery } from "@/app/serviceRedux/serviceApi";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const CreateBooking = () => {
  const [addBooking, { isLoading }] = useAddBookingMutation();
  const { data: services } = useGetServiceQuery();
  const service = services?.data;
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const [bookingData, setBookingData] = useState({
    service: "",
    bookingDate: "",
    bookingTime: "",
    address: "",
    notes: "",
    status: "pending",
  });

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await addBooking(bookingData).unwrap();
      alert("Booking added successfully");
      setBookingData({
        service: "",
        bookingDate: "",
        bookingTime: "",
        address: "",
        notes: "",
        status: "pending",
      });
      router.push("/bookingService");
    } catch (err) {
      alert("Booking not created");
      console.error(err);
    }
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f2ef] px-4">
      <div className="max-w-lg w-full bg-[#fffaf7] shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-[#3b3a36] text-center mb-6">
          Book a Service
        </h2>

        <form onSubmit={handleBooking} className="space-y-5">
          {/* Service Dropdown */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Select Service
            </label>
            <select
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
              value={bookingData.service}
              onChange={(e) =>
                setBookingData({ ...bookingData, service: e.target.value })
              }
              required
            >
              <option value="">Choose a service</option>
              {service &&
                service.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.title} - ${s.price}
                  </option>
                ))}
            </select>
          </div>

          {/* Booking Date */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Booking Date
            </label>
            <input
              type="date"
              value={bookingData.bookingDate}
              onChange={(e) =>
                setBookingData({ ...bookingData, bookingDate: e.target.value })
              }
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
              required
            />
          </div>

          {/* Booking Time */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Booking Time
            </label>
            <input
              type="time"
              value={bookingData.bookingTime}
              onChange={(e) =>
                setBookingData({ ...bookingData, bookingTime: e.target.value })
              }
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
              required
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Address
            </label>
            <input
              type="text"
              value={bookingData.address}
              onChange={(e) =>
                setBookingData({ ...bookingData, address: e.target.value })
              }
              placeholder="Enter your address"
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
              required
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Notes
            </label>
            <textarea
              rows="4"
              value={bookingData.notes}
              onChange={(e) =>
                setBookingData({ ...bookingData, notes: e.target.value })
              }
              placeholder="Enter any special instructions..."
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
            ></textarea>
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Status
            </label>
            <select
              value={bookingData.status}
              onChange={(e) =>
                setBookingData({ ...bookingData, status: e.target.value })
              }
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
            >
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#e6d5c3] text-[#3b3a36] py-3 rounded-xl font-medium hover:bg-[#d1bfa7] transition disabled:opacity-50"
          >
            {isLoading ? "Booking..." : "Book Service"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateBooking;
