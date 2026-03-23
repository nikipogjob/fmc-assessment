import jwt from 'jsonwebtoken';

const JWT_SECRET = 'super-secret-key-for-local-development';

interface JwtPayload {
    sub: string;
}

export function signAccessToken(userId: string) {
    return jwt.sign(
        { sub: userId } satisfies JwtPayload,
        JWT_SECRET,
        { expiresIn: '1h' }
    );
}

export function verifyAccessToken(token: string) {
    return jwt.verify(token, JWT_SECRET) as JwtPayload;
}