'use client';

import { Alert, CircularProgress, Stack, Typography } from '@mui/material';
import { useGetTasksQuery } from '../api/tasks-api';
import { TaskCard } from './task-card';

export function TaskList() {
    const { data: tasks, isLoading, isError } = useGetTasksQuery();

    if (isLoading) {
        return (
            <Stack
                alignItems="center"
                justifyContent="center"
                sx={{ py: 8 }}
                spacing={2}
            >
                <CircularProgress />
                <Typography color="text.secondary">
                    Loading tasks...
                </Typography>
            </Stack>
        );
    }

    if (isError) {
        return (
            <Alert severity="error">
                Failed to load tasks. Please try again later.
            </Alert>
        );
    }

    if (!tasks?.length) {
        return (
            <Alert severity="info">
                You don&apos;t have any tasks yet.
            </Alert>
        );
    }

    return (
        <Stack spacing={2}>
            {tasks.map((task) =>
                <TaskCard
                    key={task.id}
                    task={task}
                />
            )}
        </Stack>
    );
}