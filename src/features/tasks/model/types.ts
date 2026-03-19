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

