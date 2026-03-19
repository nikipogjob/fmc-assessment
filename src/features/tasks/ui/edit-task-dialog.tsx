'use client';

import { Controller, useForm } from 'react-hook-form';
import { Task, UpdateTaskRequest } from '../model/types';
import { useUpdateTaskMutation } from '../api/tasks-api';
import { useEffect } from 'react';
import { toast } from 'react-toastify';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from '@mui/material';
import { taskPriorityOptions, taskStatusOptions } from '../model/constants';

interface EditTaskDialogProps {
    open: boolean;
    task: Task;
    onClose: () => void;
}

export function EditTaskDialog({ onClose, open, task }: EditTaskDialogProps) {
    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm<UpdateTaskRequest>({
        defaultValues: {
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority
        },
    });

    const [updateTask, { isLoading }] = useUpdateTaskMutation();

    useEffect(() => {
        if (!open) {
            return;
        }

        reset({
            title: task.title,
            description: task.description,
            status: task.status,
            priority: task.priority,
        });
    }, [open, task, reset]);

    const onSubmit = async (data: UpdateTaskRequest) => {
        try {
            await updateTask({
                taskId: task.id,
                body: data,
            }).unwrap();

            toast.success('Task updated sucessfully');
            onClose();
        } catch {
            toast.error('Failed to update task');
        }
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle>
                Edit Task
            </DialogTitle>

            <Stack
                component="form"
                onSubmit={handleSubmit(onSubmit)}
            >
                <DialogContent>
                    <Stack spacing={2}>
                        <TextField
                            label="Title"
                            fullWidth
                            error={Boolean(errors.title)}
                            helperText={errors.title?.message}
                            {...register('title', {
                                required: 'Title is required',
                                minLength: {
                                    value: 3,
                                    message: 'Title must be at least 3 characters'
                                },
                            })}
                        />

                        <TextField
                            label="Description"
                            fullWidth
                            error={Boolean(errors.title)}
                            helperText={errors.description?.message}
                            {...register('description', {
                                required: 'Description is required',
                                minLength: {
                                    value: 5,
                                    message: 'Description must be at least 5 characters'
                                },
                            })}
                        />

                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={2}>
                            <Controller
                                name="status"
                                control={control}
                                rules={{ required: 'Status is required' }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        label="Status"
                                        fullWidth
                                        error={Boolean(errors.status)}
                                        helperText={errors.status?.message}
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
                                )}
                            />

                            <Controller
                                name="priority"
                                control={control}
                                rules={{ required: 'Priority is required' }}
                                render={({ field }) => (
                                    <TextField
                                        {...field}
                                        select
                                        label="Priority"
                                        fullWidth
                                        error={Boolean(errors.status)}
                                        helperText={errors.status?.message}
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
                                )}
                            />
                        </Stack>
                    </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button
                        onClick={onClose}
                        disabled={isLoading}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Saving...' : 'Save changes'}
                    </Button>
                </DialogActions>
            </Stack>
        </Dialog>
    );

}