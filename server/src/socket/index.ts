import type { Server as HttpServer } from 'http';
import { Server } from 'socket.io';
import { StoredTask } from '../data/db';
import { verifyAccessToken } from '../lib/jwt';

const USER_ROOM_PREFIX = 'user';


let io: Server | null = null;

interface ReportReadyPayload {
    jobId: string;
    tasks: StoredTask[];
    generatedAt: string;
}

export function initSocket(server: HttpServer) {
    io = new Server(server, {
        cors: {
            origin: 'http://localhost:3000',
        },
    });

    io.use((socket, next) => {
        const token = socket.handshake.auth.token as string | undefined;

        if (!token) {
            next(new Error('Unauthorized'));
            return;
        }

        try {
            const payload = verifyAccessToken(token);
            socket.data.userId = payload.sub;
            socket.join(`${USER_ROOM_PREFIX}:${payload.sub}`);
            next();
        } catch {
            next(new Error('Unauthorized'));
        }
    });

    io.on('connection', (socket) => {
        console.log(`Socket conncted: ${socket.id}`);
    });

    return io;
}

export function emitReportReady(userId: string, payload: ReportReadyPayload) {
    io?.to(`${USER_ROOM_PREFIX}:${userId}`).emit('report:ready', payload);
}