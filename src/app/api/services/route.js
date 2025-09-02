import mongoose from "mongoose"
import { connectString } from "../../../../lib/database/db"
import Service from "../../../../lib/models/service"
import { NextResponse } from "next/server"
import { verifyToken } from "@/app/middleware/middleware"
import User from "../../../../lib/models/user"

await mongoose.connect(connectString)

export const GET=async()=>{
    try{
const service= await Service.find().populate("provider")
if(!service) throw new Error("No services are created yet")
return (NextResponse.json({data:service,success:true}))

    }
    catch(err){
        console.error(err)
        return(NextResponse.json({message:"No service found",},{status:404}))
    }
    

}



export const POST=async(req)=>{
try{

     const userData= await verifyToken(req)

    if(userData.role!=="admin" && userData.role!=="serviceProvider"){
        return (NextResponse.json({error:"Unauthorized"},{status:401}))
    }

    const body= await req.json()
    const createService= await Service.create({
        title:body.title,
        description:body.description,
        price:body.price,
        benefits:body.benefits,
        category:body.category,
        provider:userData.id
    })
    return (NextResponse.json({service:createService},{sucess:true}))
}
catch(err){
    console.error(err)
    return (NextResponse.json({message:`Service is not created ${err}`},{status:404}))
}
   

}