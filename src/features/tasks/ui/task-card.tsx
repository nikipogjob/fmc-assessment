'use client';

import { Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { priorityColor, priorityLabel, statusColor, statusLabel } from '../model/constants';
import { Task } from '../model/types';
import { TaskActions } from './task-actions';

interface TaskCardProps {
    task: Task
}

export function TaskCard({ task }: TaskCardProps) {
    return (
        <Card variant="outlined">
            <CardContent>
                <Stack spacing={2}>
                    <Stack
                        direction="row"
                        alignItems="flex-start"
                        justifyContent="space-between"
                        spacing={2}
                    >
                        <Stack
                            spacing={1}
                            sx={{ minWidth: 0 }}>
                            <Typography
                                variant="h6"
                                component="h2"
                            >
                                {task.title}
                            </Typography>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                {task.description || 'No description provided'}
                            </Typography>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1}
                            flexWrap="wrap"
                        >
                            <Chip
                                label={statusLabel[task.status]}
                                color={statusColor[task.status]}
                                size="small"
                            />
                            <Chip
                                label={priorityLabel[task.priority]}
                                color={priorityColor[task.priority]}
                                size="small"
                            />
                        </Stack>
                    </Stack>

                    <Typography
                        variant="caption"
                        color="text.secondary">
                        Updated: {new Date(task.updatedAt).toLocaleString()}
                    </Typography>

                    <TaskActions
                        task={task}
                    />
                </Stack>
            </CardContent>
        </Card>
    );
}
