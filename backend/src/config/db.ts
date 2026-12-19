import mongoose from 'mongoose';

/** Connects to MongoDB using MONGO_URL or the local ohara database. */
export const connectDB = async () => {
  
        const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/ohara';

        if (!mongoUrl) {
            throw new Error('MongoDB connection URL is not defined in the environment variables.');
        }

        await mongoose.connect(mongoUrl);
        console.log('Connected to MongoDB');
};