import { TaskPriority, TaskStatus, TaskStatusState } from './types';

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


export const taskStatusOptions: Array<{
    value: TaskStatus;
    label: string;
}> = [
        { value: 'todo', label: 'To do' },
        { value: 'in_progress', label: 'In progress' },
        { value: 'done', label: 'Done' },
    ];

export const taskPriorityOptions: Array<{
    value: TaskPriority;
    label: string;
}> = [
        { value: 'low', label: 'Low' },
        { value: 'medium', label: 'Medium' },
        { value: 'high', label: 'High' },
    ];
