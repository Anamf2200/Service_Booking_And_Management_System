import { NextResponse } from "next/server";
import Booking from "../../../../../lib/models/booking";
import { verifyToken } from "@/app/middleware/middleware";
import mongoose from "mongoose"


const { connectString } = require("../../../../../lib/database/db");


await mongoose.connect(connectString)

const updateById = async (bookingId, bookingData) => {
  return await Booking.findByIdAndUpdate(
    bookingId.toString(),
    bookingData,
    { new: true }
  );
};

export const PUT = async (req, { params }) => {
  try {
    const { bookingId } =await params;
    const user = await verifyToken(req);

    if (!bookingId) {
      return NextResponse.json({ message: "No bookings found" });
    }

    if (!mongoose.Types.ObjectId.isValid(bookingId)) {
      return NextResponse.json({ message: "Invalid booking ID" }, { status: 400 });
    }

    const bookingData = await req.json();
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    // Role based checks
    if (user.role === "admin" || user.role === "serviceProvider") {
      // Admin/Provider can always update
      const updatedBooking = await updateById(bookingId, bookingData);
      return NextResponse.json({ updatedBooking });
    } else if (user.role === "customer") {
      // User can only update if booking is pending
      if (booking.status !== "pending") {
        return NextResponse.json({
          message: "You can't update the booking once status is confirmed or changed",
        });
      }
      if (booking.user.toString() !== user.id) {
        return NextResponse.json({ message: "You can't update someone else's booking" });
      }
      const updatedBooking = await updateById(bookingId, bookingData);
      return NextResponse.json({ updatedBooking });
    } else {
      return NextResponse.json({ message: "Unauthorized role" }, { status: 403 });
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Something went wrong", error: err.message },
      { status: 500 }
    );
  }
};

export const DELETE = async (req, { params }) => {
  try {
    const { bookingId } =  await params;
    if (!bookingId) return NextResponse.json({ message: "No bookings found" });

    const user = await verifyToken(req);
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return NextResponse.json({ message: "Booking not found" }, { status: 404 });
    }

    // Ownership check
    if (booking.user.toString() !== user.id && user.role !== "admin") {
      return NextResponse.json({ message: "You can't delete someone else's booking" }, { status: 403 });
    }

    // Status check (admin can bypass)
    if (user.role !== "admin"  && booking.status !== "pending") {
      return NextResponse.json({ message: "You can only delete a booking while it's pending" }, { status: 400 });
    }

    await Booking.findByIdAndDelete(bookingId);

    return NextResponse.json({ message: "Booking deleted successfully", success: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Something went wrong", error: err.message },
      { status: 500 }
    );
  }
};


export const GET=async(req,{params})=>{
    const {bookingId}= await params
    if(!bookingId) return (NextResponse.json({message:"No bookings found on this Id"}))

        const booking= await Booking.findById(bookingId).populate('service')
        return (NextResponse.json({booking,message:"this the response"}))
}