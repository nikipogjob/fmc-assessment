'use client';

import { useMeQuery } from '@/features/auth/api/auth-api';
import { markAuthChecked, setAccessToken } from '@/features/auth/model/auth-slice';
import { authTokenStorage } from '@/shared/lib/storage/auth-token';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { Box, CircularProgress } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const { user, isAuthChecked, accessToken } = useAppSelector((state) => state.auth);


    useEffect(() => {
        if (accessToken !== null || isAuthChecked) {
            return;
        }
        const token = authTokenStorage.get();

        if (token) {
            dispatch(setAccessToken(token));
            return;
        }

        dispatch(markAuthChecked());
    }, [accessToken, isAuthChecked, dispatch]);

    useMeQuery(undefined, {
        skip: !accessToken || Boolean(user),
    });

    useEffect(() => {
        if (!isAuthChecked) {
            return;
        }

        if (user) {
            router.replace('/tasks');
        }
    }, [isAuthChecked, user, router]);

    const isCheckingSession = Boolean(accessToken) && !isAuthChecked;

    if (isCheckingSession) {
        return (
            <Box
                sx={{
                    minHeight: '100vh',
                    display: 'grid',
                    placeItems: 'center'
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    return <> {children}</>;

}