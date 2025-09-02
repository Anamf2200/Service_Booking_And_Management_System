import mongoose from "mongoose"
import { connectString } from "../../../../../lib/database/db"
import User from "../../../../../lib/models/user"
import { NextResponse } from "next/server"
import  jwt  from "jsonwebtoken"
import bcrypt from "bcryptjs"

export const POST=async(req)=>{
    mongoose.connect(connectString)

const {email,password}= await req.json()


const user= await User.findOne({email})
if(!user) return (NextResponse.json({error:"No user found"},{status:404}))
    const match= await bcrypt.compare(password,user.password)
if(!match) return (NextResponse.json({error:"Invalid Credentials"},{status:404}))

    const token= jwt.sign({id:user._id,email:user.email,role:user.role},process.env.JWT_SECRET,{expiresIn:"1h"})
return (NextResponse.json({token,user,result:"User loggedin Successfully"}))


}