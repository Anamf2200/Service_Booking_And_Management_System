import mongoose from "mongoose"
import { connectString } from "../../../../lib/database/db"
import User from "../../../../lib/models/user"
import { NextResponse } from "next/server"
import bcrypt from 'bcryptjs'
import fs from 'fs'
import path from 'path'
await mongoose.connect(connectString)

export const GET=async()=>{
    try{
        const users= await User.find()
       
        return(NextResponse.json({users,success:true}))

    }
    catch(error){
        console.error(error)
        return (NextResponse.json({error:error.message}))
    }
}




export const POST=async(req)=>{

    try{
        const formData= await req.formData()
        const name= formData.get("name")
        const email=formData.get("email")
        const password=formData.get("password")
        const phone=formData.get("phone")
        const file = formData.get("profileImage")
        const role=formData.get('role')
if(!file||typeof file==="string"){
    return(NextResponse.json({error:"no file found"},{status:400}))
}

const buffer= Buffer.from(await file.arrayBuffer())
const uploadDir= path.join(process.cwd(),"public","uploads")
if(!fs.existsSync(uploadDir)){
fs.mkdirSync(uploadDir,{recursive:true})
}
const filename=`${Date.now()}-${file.name}`
const filePath=path.join(uploadDir,filename)
fs.writeFileSync(filePath,buffer)
const profileImagePath=`/uploads/${filename}`
const saltroud=10
const hashedPassword= await bcrypt.hash(password,saltroud)
const user= new User({
    name,
    email,
    password:hashedPassword,
    phone,
    role,
    profileImage:profileImagePath

})

await user.save()
    return NextResponse.json({ success: true, data:user });

    }
catch(error){
    console.error(error)
    return(NextResponse.json({error:error.message}))
}
}