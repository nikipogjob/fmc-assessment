import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { taskRouter } from './routes/tasks';
import { reportRouter } from './routes/report';
import { createServer } from 'http';
import { initSocket } from './socket';

const app = express();
const PORT = 5000;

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
app.use('/api/tasks', taskRouter);
app.use('/api/report', reportRouter);

const httpServer = createServer(app);

initSocket(httpServer);

app.listen(PORT, () => {
    console.log(`API server started on http://localhost:${PORT}`);
});