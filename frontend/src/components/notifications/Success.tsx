import Snackbar from '@mui/material/Snackbar';

interface SuccessProps {
    success: string | null;
    onClose: () => void;
}

export default function Success({ success, onClose }: SuccessProps) {
    return (
        <Snackbar
            anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            open={Boolean(success)}
            autoHideDuration={3000}
            onClose={onClose}
            message={success}
        />
    );
}
