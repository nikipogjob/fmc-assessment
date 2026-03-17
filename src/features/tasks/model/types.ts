export type TaskStatus = 'todo' | 'in_progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskStatusState = 'default' | 'primary' | 'success' | 'warning' | 'error';

export interface TaskBase {
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
}

export interface Task extends TaskBase {
    id: string;
    createdAt: string;
    updatedAt: string;
    ownerId: string;
}

export type CreateTaskRequest = TaskBase;

export type UpdateTaskRequest = Partial<TaskBase>;

export const statusLabel: Record<TaskStatus, string> = {
    todo: 'To do',
    in_progress: 'In progress',
    done: 'Done'
};

export const priorityLabel: Record<TaskPriority, string> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
};

export const statusColor: Record<TaskStatus, TaskStatusState> = {
    todo: 'default',
    in_progress: 'warning',
    done: 'success',
};

export const priorityColor: Record<TaskPriority, TaskStatusState> = {
    low: 'success',
    medium: 'warning',
    high: 'error',
};