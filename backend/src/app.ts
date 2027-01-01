import express from 'express';
import cors, { type CorsOptions } from 'cors';
import cookieParser from 'cookie-parser';
import errorHandler from './middleware/errorHandler.js';
import helmet from 'helmet';
import authRoutes from './modules/auth/auth.routes.js';
import universityRoutes from './modules/university/university.routes.js';
import postRoutes from './modules/post/post.routes.js';
import userRoutes from './modules/user/user.routes.js';
import likeRoutes from './modules/Like/like.route.js';

const app = express();

// cors Config
const corsOptions: CorsOptions = {
    origin: "http://localhost:5173",
    credentials: true
};

//cors middleware
app.use(cors(corsOptions));
app.use(helmet());

// Global middlewares
// app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/v1', authRoutes);
app.use('/api/v1', universityRoutes);
app.use('/api/v1', postRoutes);
app.use('/api/v1', userRoutes);
app.use('/api/v1', likeRoutes);



/** GET / returns the API welcome message. */
app.get('/', (req, res) => {
    res.json({ message: 'welcome to OHARA' });
});

/** 404 - Route not found */
app.use((req, res, next) => {
    res.status(404).json({ message: 'Route not found' });
});

app.use(errorHandler);

export default app;
