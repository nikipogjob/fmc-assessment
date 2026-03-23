export interface StoredUser {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    passwordHash: string;
    createdAt: string;
}

export const db = {
    users: [] as StoredUser[],
};