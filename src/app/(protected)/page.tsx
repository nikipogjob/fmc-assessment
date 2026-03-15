import { Box, Typography } from '@mui/material';

export default function TaskPage() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography
                variant="h4"
                component="h1"
            >
                Tasks
            </Typography>

            <Typography sx={{ mt: 2 }}>
                Protected page
            </Typography>
        </Box>
    );
}