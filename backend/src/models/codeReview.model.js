import mongoose from "mongoose";

const codeRiviewSchema=new mongoose.Schema(
    {
    code:{
        type:String,
        required:true,
    },
    language:{
        type:String,
        required:true,
    },
    review:{
        type:String //Ai response give here
    },
    status:{
        type:String,
        enum:["Pending","Reviewed"],
        default:["Pending"]
    },
},
{timestamp:true}   //adds createdAt and updatedAt automatically
);

export default mongoose.model("CodeReview",codeRiviewSchema);