import { verifyToken } from "@/app/middleware/middleware"
import { NextResponse } from "next/server"



export const GET=async(req)=>{
   try{ const userData= await verifyToken(req)
    const role= userData.role
    const id=userData.id
    if(userData.role=="customer"){
        return (NextResponse.json({user:"Welcome customer",success:true,role,id}))
    }
    else if(userData.role=="serviceProvider"){
        return (NextResponse.json({user:"Welcome Service provider",success:true,role,id}))
    }
     else if(userData.role=="admin"){
        return (NextResponse.json({user:"Welcome admin",success:true,role,id}))
    }
   
}
 catch(err){

    console.error(err)
    return (NextResponse.json({message:"Unauthorized"},{status:404}))
 }
}