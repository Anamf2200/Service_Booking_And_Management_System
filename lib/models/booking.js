import mongoose from "mongoose";


const bookingSchem=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    service:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Service",
        required:true
    },
    bookingDate:{
        type:Date,
        required:true
    },
    bookingTime:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },

    notes:{
        type:String,
        required:true
    },
     status: {
    type: String,
    enum: ["pending", "confirmed", "completed", "cancelled"],
    default: "pending"
  },
  createdAt:{

    type:Date,
    default:Date.now
  }

});

export default mongoose.models.booking||mongoose.model("booking",bookingSchem)