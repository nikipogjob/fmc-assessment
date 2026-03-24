import type { NextFunction, Request, Response } from 'express';

import { db } from '../data/db';
import { verifyAccessToken } from '../lib/jwt';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer')) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    const token = authHeader.slice('Bearer '.length);

    try {
        const payload = verifyAccessToken(token);
        const user = db.users.find((item) => item.id === payload.sub);

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized',
            });
        }

        req.user = user;
        next();
    } catch {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }
}