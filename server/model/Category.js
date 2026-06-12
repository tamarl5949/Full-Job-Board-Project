// Category.js
import mongoose, { model, Schema } from "mongoose";

const Category = Schema({
    name: { 
        type: String, 
        required: true,
        enum: ["זמנית" , "התמתחות" , "סטודנטית" , "חלקית" , "מהבית" , "משרה מלאה"]
    }})

export default mongoose.models.Category || mongoose.model('Category', Category);