import mongoose from "mongoose";




const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
        
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:['admin','manager','customer','serviceProvider'],
         default:'customer'
    },
    phone:{
        type:String,
        required:true,
         match: [/^\d{11}$/, "Phone number must be exactly 11 digits"]
        
        
    },
      profileImage:{
        type:String
      
      },
          status:
           { type: String, 
            enum: ["active", "inactive", "banned"], 
            default: "active"
         }

  


    },
  { timestamps: true });

  export default mongoose.models.User||mongoose.model("User",userSchema)