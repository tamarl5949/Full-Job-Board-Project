// Job.js
import mongoose, { model, Schema } from "mongoose";

const Job = Schema({
    company_name: String,
    description: String,
    experience: Number,
    advertiser_code: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'Advertiser'
    },
    category_code: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'Category'
    },
    url: String,
})

export default mongoose.models.Job || mongoose.model('Job', Job)