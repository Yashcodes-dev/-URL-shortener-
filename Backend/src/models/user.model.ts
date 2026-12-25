import { Schema, model } from "mongoose";
import bcrypt from "bcrypt"
import type { Model } from "mongoose";

export interface IUser {
    fullname: string;
    email: string;
    password: string;
}

export interface IUserMethods {
    
}

const UserSchema = new Schema<IUser>(
{
    fullname:{
        type: String,
        required:true,
        trim: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password:{
        type: String,
        required: [true, 'Password is required'],
    }
},{timestamps: true})







UserSchema.pre("save", async function() {
    if(!this.isModified("password")){
        next
    }
   const newPass = await bcrypt.hash(this.password, 10)
   this.password = newPass;
})




export const User = model<IUser>("User", UserSchema)
