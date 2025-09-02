import mongoose from "mongoose"
import User from "../../../../../lib/models/user"
import { connectString } from "../../../../../lib/database/db"
import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"
import fs from "fs"
import path from "path"
        await mongoose.connect(connectString)


export const PUT=async(req,{params})=>{
    try{
       const formData= await req.formData()
    //    console.log(formData)
      
    const { userId } = await params; 
                const name= formData.get("name")
        const email=formData.get("email")
        const password=formData.get("password")
        const phone=formData.get("phone")
        const file = formData.get("profileImage")
        const role=formData.get('role')

        const user= await User.findById(userId)
if(!user)return (NextResponse.json({error:"No user found"},{status:404}))
    if(name)user.name=name;
if(email)user.email=email;
if(phone)user.phone=phone;
if(role)user.role=role

if(password){
    const saltround=10
    user.password=await bcrypt.hash(password,saltround)
}

if(file && file instanceof File){
    const buffer= Buffer.from(await file.arrayBuffer())
    const uploadDir= path.join(process.cwd(),"public","uploads")
    if(!fs.existsSync(uploadDir)){
        fs.mkdir(uploadDir,{recursive:true})
    }

    if(user.profileImage){
        const oldPath=path.join(process.cwd(),"public",user.profileImage)
        if(fs.existsSync(oldPath)){
            fs.unlinkSync(oldPath)
        }
    }
    const filename= `${Date.now()}-${file.name}`
    const filePath= path.join(uploadDir,filename)
    fs.writeFileSync(filePath,buffer)
    user.profileImage=`/uploads/${filename}`
}

await user.save();
    return NextResponse.json({ success: true, data: "user updated successfully" });

    }
    catch(error){
        console.error(error)
        return(NextResponse.json({error:error.message}))
    }
}

export const DELETE=async(req,value)=>{
    try{
        const user =value.params.userId
        const id={_id:user}
        const deletedUser= await User.findOneAndDelete(id)
        if(!id) return (NextResponse.json({error:"no user found"},{status:404}))
            return (NextResponse.json({user:'User deleted successfuly'},{success:true}))
    }
  catch(error){
        console.error(error)
        return(NextResponse.json({error:error.message}))
    }}

    export const GET=async(req,value)=>{
        try{

            const user= await value.params.userId
const id= {_id:user}
const data= await User.findById(id)
return (NextResponse.json({user:data},{success:true}))
        }

           catch(error){
        console.error(error)
        return(NextResponse.json({error:error.message}))
    }
}