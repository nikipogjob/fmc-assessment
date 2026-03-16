import { LogoutButton } from '@/features/auth/ui/logout-button';
import { Box, Stack, Typography } from '@mui/material';

export default function TasksPage() {
    return (
        <Box sx={{ p: 4 }}>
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

            <Typography sx={{ mt: 3 }}>
                Protected page
            </Typography>
        </Box>
    );
}