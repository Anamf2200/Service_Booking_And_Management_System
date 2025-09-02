import mongoose from "mongoose";

const serviceSchema= new mongoose.Schema({

    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    benefits:{
        type:[String],
        required:true
    },
    category:{
        type:String,
        required:true
    },
    provider:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
        status:
         { type: String,
             enum: ["active", "inactive"],
              default: "active" }


},{timestamps:true})

export default mongoose.models.Service||mongoose.model("Service",serviceSchema)