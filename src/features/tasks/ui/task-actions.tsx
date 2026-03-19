'use client';

import { useState } from 'react';
import { Task } from '../model/types';
import { useDeleteTaskMutation } from '../api/tasks-api';
import { toast } from 'react-toastify';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material';
import { EditTaskDialog } from './edit-task-dialog';

interface TaskActionsProps {
    task: Task
}

export function TaskActions({ task }: TaskActionsProps) {
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

    const [deleteTask, { isLoading: isDeleting }] = useDeleteTaskMutation();

    const handleDelete = async () => {
        try {
            await deleteTask(task.id).unwrap();
            toast.success('Task deleted successfully');
            setIsDeleteConfirmOpen(false);
        } catch {
            toast.error('Failed to delete task');
        }
    };

    return (
        <>
            <Stack
                direction="row"
                spacing={1}
            >
                <Button
                    size="small"
                    variant="outlined"
                    onClick={() => setIsEditOpen(true)}
                >
                    Edit
                </Button>
                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => setIsDeleteConfirmOpen(true)}
                >
                    Delete
                </Button>
            </Stack>

            <EditTaskDialog
                open={isEditOpen}
                task={task}
                onClose={() => setIsEditOpen(false)}
            />

            <Dialog
                open={isDeleteConfirmOpen}
                onClose={() => setIsDeleteConfirmOpen(false)}
                fullWidth
                maxWidth="xs"
            >
                <DialogTitle>
                    Delete task
                </DialogTitle>

                <DialogContent>
                    <Typography>
                        Are you sure you want to delete &quot;{task.title}&quot;?
                    </Typography>
                </DialogContent>

                <DialogActions>
                    <Button
                        onClick={() => setIsDeleteConfirmOpen(false)}
                        disabled={isDeleting}
                    >
                        Cancel
                    </Button>
                    <Button
                        color="error"
                        variant="contained"
                        onClick={handleDelete}
                        disabled={isDeleting}
                    >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

