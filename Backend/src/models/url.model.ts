import { Schema, model } from "mongoose";

export interface IUrl {
    originalUrl: string;
    shortCode: string;
    clicks: number
}

const UrlSchema = new Schema<IUrl>(
    {
        originalUrl:{
            type: String,
            required: true,
            trim: true
        },
        shortCode:{
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        clicks: {
            type: Number,
            default: 0
        }
},{timestamps: true})


export const Url = model<IUrl>("Url", UrlSchema)