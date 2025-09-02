import mongoose from "mongoose"
import { connectString } from "../../../../lib/database/db"
import Booking from "../../../../lib/models/booking"
import { NextResponse } from "next/server"
import { verifyToken } from "@/app/middleware/middleware"

await mongoose.connect(connectString)

export const GET=async()=>{
    try{
         let bookings= await Booking.find().populate("user").populate("service")
    if(!bookings)return (NextResponse.json({message:"No bookings found"}))
        return (NextResponse.json({bookings,success:true}))
    }
    catch(err){
        console.error(err)
        return (NextResponse.json({message:"Something went wrong"},{error:404}))
    }
   
}

export const POST=async(req)=>{
    try{
        const data=await req.json()
        console.log(data)
        const user= await verifyToken(req)
        
        if(user.role!=="customer")throw new Error("You are not authorized")
            if(!data.service) throw new Error("service Id is required")
        const bookingData= await Booking.create({
    user:user.id,
    service:data.service,
    bookingDate:data.bookingDate,
    bookingTime:data.bookingTime,
    address:data.address,
    notes:data.notes,

        })
        return (NextResponse.json({bookingData,success:true}))
    }
      catch(err){
        console.error(err)
        return (NextResponse.json({message:"Something went wrong"},{error:404}))
    }
}