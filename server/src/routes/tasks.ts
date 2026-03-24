import { Router } from 'express';
import { requireAuth } from '../middleware/require-auth';
import { db, StoredTaskPriority, StoredTaskStatus } from '../data/db';

const taskRouter = Router();

taskRouter.use(requireAuth);

taskRouter.get('/', (req, res) => {
    const currentUser = req.user;

    if (!currentUser) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const userTasks = db.tasks.filter(
        (task) => task.ownerId === currentUser.id,
    );

    return res.status(200).json(userTasks);
});

taskRouter.post('/', (req, res) => {
    const currentUser = req.user;

    if (!currentUser) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const { description, priority, status, title } = req.body as {
        title?: string;
        description?: string;
        status?: StoredTaskStatus;
        priority?: StoredTaskPriority;
    };

    if (!title || !description || !status || !priority) {
        return res.status(400).json({
            message: 'All field are required'
        });
    }

    const now = new Date().toISOString();

    const newTask = {
        id: crypto.randomUUID(),
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        createdAt: now,
        updatedAt: now,
        ownerId: currentUser.id,
    };

    db.tasks.push(newTask);

    return res.status(201).json(newTask);
});

taskRouter.patch('/:taskId', (req, res) => {
    const currentUser = req.user;

    if (!currentUser) {
        return res.status(401).json({
            message: 'Unauthorized'
        });
    }

    const { taskId } = req.params;

    const task = db.tasks.find((task) => task.id === taskId);

    if (!task || task.ownerId !== currentUser.id) {
        return res.status(404).json({
            message: 'Task not found'
        });
    }

    const { description, priority, status, title } = req.body as {
        title?: string;
        description?: string;
        status?: StoredTaskStatus;
        priority?: StoredTaskPriority;
    };

    if (title !== undefined) {
        task.title = title.trim();
    }

    if (description !== undefined) {
        task.description = description.trim();
    }

    if (status !== undefined) {
        task.status = status;
    }

    if (priority !== undefined) {
        task.priority = priority;
    }

    task.updatedAt = new Date().toISOString();

    return res.status(200).json(task);
});

taskRouter.delete('/:taskId', (req, res) => {
    const currentUser = req.user;

    if (!currentUser) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const { taskId } = req.params;

    const taskIndex = db.tasks.findIndex(
        (task) => task.id === taskId && task.ownerId === currentUser.id,
    );

    if (taskIndex === -1) {
        return res.status(404).json({
            message: 'Task not found',
        });
    }
    db.tasks.splice(taskIndex, 1);

    return res.status(200).json({
        success: true,
    });
});

export { taskRouter };