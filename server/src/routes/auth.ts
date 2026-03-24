import bcrypt from 'bcryptjs';
import { Router } from 'express';

import { db } from '../data/db';
import { signAccessToken } from '../lib/jwt';
import { requireAuth } from '../middleware/require-auth';

const authRouter = Router();

authRouter.post('/register', async (req, res) => {
    const { firstName, lastName, email, password } = req.body as {
        firstName?: string;
        lastName?: string;
        email?: string;
        password?: string;
    };

    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({
            message: 'All fields are requierd',
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = db.users.find(
        (user) => user.email === normalizedEmail,
    );

    if (existingUser) {
        return res.status(409).json({
            message: 'User already exists',
        });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = {
        id: crypto.randomUUID(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: normalizedEmail,
        passwordHash,
        createdAt: new Date().toISOString(),
    };

    db.users.push(newUser);

    const accessToken = signAccessToken(newUser.id);

    return res.status(201).json({
        user: {
            id: newUser.id,
            firstName: newUser.firstName,
            lastName: newUser.lastName,
            email: newUser.email,
        },
        acessToken: accessToken,
    });

});
authRouter.post('/login', async (req, res) => {
    const { email, password } = req.body as {
        email?: string;
        password?: string;
    };

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required',
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = db.users.find(
        (user) => user.email === normalizedEmail,
    );

    if (!existingUser) {
        return res.status(401).json({
            message: 'Invalid credentials',
        });
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        existingUser.passwordHash,
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            message: 'Invalid credentials',
        });
    }

    const accessToken = signAccessToken(existingUser.id);

    return res.status(200).json({
        user: {
            id: existingUser.id,
            firstName: existingUser.firstName,
            lastName: existingUser.lastName,
            email: existingUser.email,
        },
        accessToken,
    });
});

authRouter.get('/me', requireAuth, (req, res) => {
    const user = req.user;

    if (!user) {
        return res.status(401).json({
            message: 'Unauthorized',
        });
    }

    return res.status(200).json({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
    });
});

authRouter.post('/logout', (_req, res) => {
    return res.status(200).json({
        message: 'Logged out successfully',
    });
});

export { authRouter };