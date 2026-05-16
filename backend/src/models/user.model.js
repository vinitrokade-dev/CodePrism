import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema=new mongoose.Schema(
    {
        name:{
        type:String,
        required:[true,"Name is Required"],
        trim:true,
        minlength:2,
        maxlength:50,
              },
        email:{
            type:String,
            required:[type,"Eail is required"],
            unique:true,
            trim:true,
            lowercase:true,
        },
        password:{
            type:String,
            required:[true,"Password is required"],
            minlength:10,
        },
},
{
    timestamp:true
}
);

userSchema.pre("save",async function(next){
    if(!this.isModified(this.password)) return next();
    const salt =await bcrypt.genSalt(12);
    this.password=await bcrypt.hash(this.password,salt);
    next();
});

userSchema.methods.comparePassword=async function(enteredPassword){
    return await comparePassword(enteredPassword,this.password);
};

const User=mongoose.model("User",userSchema);

export default User;