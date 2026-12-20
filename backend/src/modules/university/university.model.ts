import mongoose from 'mongoose';

const universitySchema = new mongoose.Schema({
    uniName: {
        type: String,
        required: true,
        trim: true
    },
    city: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    state: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    country: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    }
}, { timestamps: true });

export const University = mongoose.model('University', universitySchema);
