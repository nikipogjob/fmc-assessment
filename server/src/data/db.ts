export interface StoredUser {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    createdAt: string;
}

export interface StoredTask {
    id: string;
    title: string;
    description: string;
    status: StoredTaskStatus;
    priority: StoredTaskPriority;
    createdAt: string;
    updatedAt: string;
    ownerId: string;
}

export type StoredTaskStatus = 'todo' | 'in_progress' | 'done';
export type StoredTaskPriority = 'low' | 'medium' | 'high';


export const db = {
    users: [] as StoredUser[],
    tasks: [] as StoredTask[],
};