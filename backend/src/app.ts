import express from 'express';
const app = express();
import authRoutes from './routes/auth.routes.js';

app.use(express.json());

app.use('/api/auth', authRoutes);


app.get('/', (req, res) => {
    res.json({ message: 'welcome to OHARA' });
});

export default app;
