import express from 'express';
import cookieParser from 'cookie-parser';
const app = express();
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './modules/auth/auth.routes.js';
import universityRoutes from './modules/university/university.routes.js';

// app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api', universityRoutes);


/** GET / returns the API welcome message. */
app.get('/', (req, res) => {
    res.json({ message: 'welcome to OHARA' });
});

app.use(errorHandler);

export default app;
