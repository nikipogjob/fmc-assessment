import { LogoutButton } from '@/features/auth/ui/logout-button';
import { TaskList } from '@/features/tasks/ui/tasks-list';
import { Box, Stack, Typography } from '@mui/material';

export default function TasksPage() {
    return (
        <Box sx={{ p: 4 }}>
            <Stack spacing={3}>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={2}
                >
                    <Typography
                        variant="h4"
                        component="h1"
                    >
                        Tasks
                    </Typography>
                    <LogoutButton />
                </Stack>
                <TaskList />
            </Stack>
        </Box>
    );
}