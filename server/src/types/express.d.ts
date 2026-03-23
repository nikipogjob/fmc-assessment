import type { StoredUser } from '../data/db';

declare global {
    namespace Express {
        interface Request {
            user?: StoredUser;
        }
    }
}

export { };