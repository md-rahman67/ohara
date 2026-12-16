import mongoose from 'mongoose';

export const connectDB = async () => {
  
        const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/ohara';

        if (!mongoUrl) {
            throw new Error('MongoDB connection URL is not defined in the environment variables.');
        }

        await mongoose.connect(mongoUrl);
        console.log('Connected to MongoDB');
};