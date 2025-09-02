"use client"
import { useUpdateBookingMutation, useGetBookingByIdQuery } from "@/app/bookingRedux/bookingApi"
import { useParams, useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import { useSelector } from "react-redux"

const EditBooking = () => {
  const router = useRouter()
  const { bookingId } = useParams()
  const user = useSelector((state) => state.auth.user)

  const [editBooking] = useUpdateBookingMutation()
  const { data: bookingData, isLoading, isError } = useGetBookingByIdQuery(bookingId)

  const [updateData, setupdateData] = useState({
    service: "",
    bookingDate: "",
    bookingTime: "",
    address: "",
    notes: "",
    status: "pending",
  })

  const updateBooking = async (e) => {
    e.preventDefault()
    try {
      await editBooking({ bookingId, updateData }).unwrap()
      alert("Details updated successfully")
      router.push("/bookingService")
    } catch (err) {
      alert("There was an error")
      console.error(err)
    }
  }

  useEffect(() => {
    if (bookingData?.booking) {
      const b = bookingData.booking
      const formattedDate = b.bookingDate ? new Date(b.bookingDate).toISOString().split("T")[0] : ""
      setupdateData({
        service: b.service._id || "",
        bookingDate: formattedDate || "",
        bookingTime: b.bookingTime || "",
        address: b.address || "",
        notes: b.notes || "",
        status: b.status || "",
      })
    }
  }, [bookingData])

  if (isLoading) return <p>Loading booking data...</p>
  if (isError) return <p>There was an error loading booking data.</p>

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f5f2ef] px-4">
      <div className="max-w-2xl w-full bg-[#fffaf7] shadow-lg rounded-2xl p-8">
        <h2 className="text-2xl font-semibold text-[#3b3a36] text-center mb-6">
          Update Booking
        </h2>

        <form className="space-y-5" onSubmit={updateBooking}>
          {/* Service Title */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Service
            </label>
            <input
              value={bookingData?.booking?.service?.title || ""}
              type="text"
              disabled
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] text-[#3b3a36] focus:outline-none"
            />
          </div>

          {/* Booking Date */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Date
            </label>
            <input
              value={updateData.bookingDate}
              onChange={(e) => setupdateData({ ...updateData, bookingDate: e.target.value })}
              type="date"
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
            />
          </div>

          {/* Booking Time */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Time
            </label>
            <input
              value={updateData.bookingTime}
              onChange={(e) => setupdateData({ ...updateData, bookingTime: e.target.value })}
              type="time"
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Address
            </label>
            <textarea
              value={updateData.address}
              onChange={(e) => setupdateData({ ...updateData, address: e.target.value })}
              rows="3"
              placeholder="Enter your address"
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
            ></textarea>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Notes
            </label>
            <textarea
              value={updateData.notes}
              onChange={(e) => setupdateData({ ...updateData, notes: e.target.value })}
              rows="3"
              placeholder="Special instructions..."
              className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
            ></textarea>
          </div>

          {/* Status Dropdown (conditional) */}
          {(user?.role === "admin" ||
            user?.role === "serviceProvider" ||
            (user?.role === "customer" &&
              bookingData?.booking?.status !== "confirmed" &&
              bookingData?.booking?.status !== "completed" &&
              bookingData?.booking?.status !== "cancelled")) && (
            <div>
              <label className="block text-sm font-medium text-[#3b3a36] mb-2">
                Status
              </label>
              <select
                value={updateData.status}
                onChange={(e) => setupdateData({ ...updateData, status: e.target.value })}
                className="w-full border border-[#d1c7bf] rounded-xl p-3 bg-[#faf7f4] focus:ring-2 focus:ring-[#d1bfa7] focus:outline-none"
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="w-full bg-[#e6d5c3] text-[#3b3a36] py-3 rounded-xl font-medium hover:bg-[#d1bfa7] transition disabled:opacity-50"
            >
              Update Booking
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditBooking
