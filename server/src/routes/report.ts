import { Router } from 'express';
import { requireAuth } from '../middleware/require-auth';
import { db } from '../data/db';
import { emitReportReady } from '../socket';

const reportRouter = Router();

reportRouter.post('/generate', requireAuth, (req, res) => {
    const currentUser = req.user;

    if (!currentUser) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const jobId = crypto.randomUUID();

    const userTasks = db.tasks.filter(
        (task) => task.ownerId === currentUser.id,
    );

    setTimeout(() => {
        emitReportReady(currentUser.id, {
            jobId,
            tasks: userTasks,
            generatedAt: new Date().toISOString(),
        });
    }, 1500);

    return res.status(202).json({
        jobId,
        message: 'Report generation started',
    });
});

export { reportRouter };