import "dotenv/config.js";
import app from './app.js';
import { connectDB } from './config/db.js';

const PORT: number = Number(process.env.PORT) || 5000;

if (!process.env.JWT_SECRET) {
    console.error("JWT_SECRET is not defined in the environment variables.");
    process.exit(1);
}

/** Starts the HTTP server after MongoDB connects. */
const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        console.error('Failed to start the server:', error);
        process.exit(1);
    }
}

startServer();