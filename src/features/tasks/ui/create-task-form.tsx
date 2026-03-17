'use client';

import { useForm } from 'react-hook-form';
import { CreateTaskRequest } from '../model/types';
import { useCreateTaskMutation } from '../api/tasks-api';
import { toast } from 'react-toastify';
import { Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { taskPriorityOptions, taskStatusOptions } from '../model/constants';

export function CreateTaskForm() {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateTaskRequest>({
        defaultValues: {
            title: '',
            description: '',
            status: 'todo',
            priority: 'medium',
        }
    });

    const [createTask, { isLoading }] = useCreateTaskMutation();

    const onSubmit = async (data: CreateTaskRequest) => {
        try {
            await createTask(data).unwrap();
            toast.success('Task created successfullly');
            reset();
        } catch {
            toast.error('Failed to create task');
        }
    };

    return (
        <Card variant="outlined">
            <CardContent>
                <Stack
                    component="form"
                    spacing={2}
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <Typography
                        variant="h6"
                        component="h2"
                    >
                        Create task
                    </Typography>

                    <TextField
                        label="Titile"
                        fullWidth
                        error={Boolean(errors.title)}
                        helperText={errors.title?.message}
                        {...register('title', {
                            required: 'Title is required',
                            minLength: {
                                value: 3,
                                message: 'Title must be at least 3 characters',
                            },
                        })}
                    />

                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        error={Boolean(errors.description)}
                        helperText={errors.title?.message}
                        {...register('description', {
                            required: 'Description is required',
                            minLength: {
                                value: 5,
                                message: 'Description must be at least 5 characters',
                            },
                        })}
                    />
                    <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        spacing={2}>
                        <TextField
                            select
                            label="Status"
                            fullWidth
                            defaultValue="todo"
                            helperText={errors.status?.message}
                            {...register('status', {
                                required: 'Status is required',
                            })}
                        >
                            {taskStatusOptions.map((option) => (
                                <MenuItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>

                        <TextField
                            select
                            label="Priority"
                            fullWidth
                            defaultValue="medium"
                            helperText={errors.priority?.message}
                            {...register('priority', {
                                required: 'Priority is required',
                            })}
                        >
                            {taskPriorityOptions.map((option) => (
                                <MenuItem
                                    key={option.value}
                                    value={option.value}
                                >
                                    {option.label}
                                </MenuItem>
                            ))}
                        </TextField>
                    </Stack>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isLoading}>
                        {isLoading ? 'Creating...' : 'Create task'}
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    );

}