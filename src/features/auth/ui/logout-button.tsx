'use client';
import { useAppDispatch } from '@/shared/store/hooks';
import { useRouter } from 'next/navigation';
import { useLogoutMutation } from '../api/auth-api';
import { toast } from 'react-toastify';
import { baseApi } from '@/shared/api/base-api';
import { Button } from '@mui/material';

export function LogoutButton() {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const [logout, { isLoading }] = useLogoutMutation();

    const handleLogout = async () => {
        try {
            await logout().unwrap();
            toast.success('Successfully logged out');
        } catch {
            toast.warning('Server logout failed, local session was cleared');
        } finally {
            dispatch(baseApi.util.resetApiState());
            router.replace('/login');
        }
    };

    return (
        <Button
            variant="outlined"
            color="inherit"
            onClick={handleLogout}
            disabled={isLoading}
        >
            {isLoading ? 'Signing out ...' : 'Logout'}
        </Button>
    );
}