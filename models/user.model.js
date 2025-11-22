import mongoose from "mongoose"

 const userSchema =new mongoose.Schema({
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
    lastLogin:{
        type:Date,
        default:Date.now
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    resetpasswordToken:String,// update password
    resetpasswordExpiresAt:Date,// expires 
    verificationToken:String,//verify them
    verificationTokenExpiresAt:Date,//expires in ....

 },
 {timestamps:true}
)

export const User= mongoose.model("User",userSchema)