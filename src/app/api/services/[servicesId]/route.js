import mongoose from "mongoose"
import { connectString } from "../../../../../lib/database/db"
import Service from "../../../../../lib/models/service"
import { NextResponse } from "next/server"
import { verifyToken } from "@/app/middleware/middleware"
export const dynamic = "force-dynamic";

await mongoose.connect(connectString)
export const PUT=async(req,{params})=>{
    try{
        const {servicesId}=  params
if(!servicesId) return (NextResponse.json({message:"No service found"}))
const serviceData= await req.json()

const service= await Service.findById(servicesId)
if(!service) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }

    const userData= await verifyToken(req)
    if (userData.role === "serviceProvider") {
      if (service.provider.toString() !== userData.id) {
        return NextResponse.json({ message: "Not authorized to update this service" }, { status: 403 });
      }
    } else if (userData.role !== "admin") {
      return NextResponse.json({ message: "Only admin or service provider can update services" }, { status: 403 });
    }
    
const updatedService= await Service.findByIdAndUpdate(servicesId,serviceData,{new:true})
if(!updatedService) throw new Error("No service created")
    return (NextResponse.json({service:"Service updated successfully",success:true}))
    }
    catch(err){
        console.error(err)
        return (NextResponse.json({message:"Somehting went wrong"},{status:401}))
    }


}

export const DELETE=async(req,{params})=>{
  try{
    const {servicesId}= await  params

   const userData= await verifyToken(req)
   const service= await Service.findById(servicesId)
   
   if(!service) {
      return NextResponse.json({ message: "Service not found" }, { status: 404 });
    }
    if (userData.role === "serviceProvider") {
      if (service.provider.toString() !== userData.id) {
        return NextResponse.json({ message: "Not authorized to update this service" }, { status: 403 });
      }
    } else if (userData.role !== "admin") {
      return NextResponse.json({ message: "Only admin or service provider can update services" }, { status: 403 });
    }
    const deletedService= await Service.findByIdAndDelete(servicesId)
          if(!servicesId) return (NextResponse.json({error:"no service found"},{status:404}))

    return (NextResponse.json({message:"service deleted successfully",success:true}))

  }
 catch(err){
        console.error(err)
        return (NextResponse.json({message:"Somehting went wrong"},{status:401}))
    }
  
}

export async function GET(req,{params}){
  const {servicesId}= await params
  if(!servicesId)return (NextResponse.json({message:"No service found on this id"}))
  const service= await Service.findById(servicesId)
  return (NextResponse.json({data:service,success:true}))

}