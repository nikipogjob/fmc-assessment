'use client';

import { useMeQuery } from '@/features/auth/api/auth-api';
import { markAuthChecked, setAccessToken } from '@/features/auth/model/auth-slice';
import { authTokenStorage } from '@/shared/lib/storage/auth-token';
import { useAppDispatch, useAppSelector } from '@/shared/store/hooks';
import { Box, CircularProgress } from '@mui/material';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react';

export default function ProtectedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const { user, isAuthChecked, accessToken } = useAppSelector((state) => state.auth);


    useEffect(() => {
        const token = authTokenStorage.get();
        if (token) {
            dispatch(setAccessToken(token));
            return;
        }

        dispatch(markAuthChecked());
    }, [dispatch]);

    useMeQuery(undefined, {
        skip: !accessToken,
    });

    useEffect(() => {
        if (!isAuthChecked) {
            return;
        }

        if (!user) {
            router.replace('/login');
        }
    }, [isAuthChecked, user, router]);

    const isCheckingAuth = !isAuthChecked;

    if (isCheckingAuth) {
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

    if (!user) {
        return null;
    }

    return <> {children}</>;

}

