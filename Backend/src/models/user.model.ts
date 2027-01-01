import { Schema, model, type Model } from "mongoose";
import bcrypt from "bcrypt"


export interface IUser {
    fullname: string;
    email: string;
    password: string;
}

export interface IUserMethods {
    isPasswordCorrect(password: string) : Promise<boolean>;
}

type UserModel = Model<IUser, {}, IUserMethods>

const UserSchema = new Schema<IUser, UserModel, IUserMethods>(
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
        return;
    }
   const newPass = await bcrypt.hash(this.password, 10)
   this.password = newPass;
})

UserSchema.methods.isPasswordCorrect = async function(password : string){
    return await bcrypt.compare(password, this.password)
}


export const User = model<IUser, UserModel>("User", UserSchema)
