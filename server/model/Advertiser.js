// Advertiser.js
import { model, Schema } from "mongoose";

const Advertiser = Schema({
    email:String,
    password:Number,
    phone:Number
})

export default model("Advertiser", Advertiser)