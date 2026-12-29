import Snackbar from '@mui/material/Snackbar';
import { Box } from '@mui/material';

interface ErrorProps {
    error: string | null;
    onClose: () => void;
}

export default function Error({ error, onClose }: ErrorProps) {
    return (
        <Box sx={{ backgroundColor: 'red' }}>
            <Snackbar
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
                open={Boolean(error)}
                autoHideDuration={3000}
                onClose={onClose}
                message={error}
            />
        </Box>
    );
}
