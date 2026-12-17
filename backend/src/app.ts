import express from 'express';
import cookieParser from 'cookie-parser';
const app = express();
import authRoutes from './routes/auth.routes.js';

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);


app.get('/', (req, res) => {
    res.json({ message: 'welcome to OHARA' });
});

export default app;
