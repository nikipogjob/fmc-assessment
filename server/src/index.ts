import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';

const app = express();
const PORT = 5000;

app.use(
    cors({
        origin: 'http://localhost:3000',
    }),
);

app.use(
    cors({
        origin: 'http://localhost:3000',
    }),
);

app.use(express.json());

app.get('/api/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'API server is running',
    });
});

app.use('/api/auth', authRouter);

app.listen(PORT, () => {
    console.log(`API server started on http://localhost:${PORT}`);
});