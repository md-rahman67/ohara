import { Box, Paper, TextField, Button, Autocomplete, Typography } from '@mui/material';




export default function Register() {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                backgroundColor: '#f5f3eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 3
            }}
        >
            <Paper elevation={0}
                sx={{
                    padding: 4,
                    backgroundColor: '#fffefa',
                    border: '1px solid #000000',
                    borderRadius: 2

                }}
            >
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant='h3'
                        sx={{
                            fontWeight: 'bold',
                            color: '#992409',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >
                        Ohara
                    </Typography>

                    <Typography variant='body2'
                        sx={{
                            color: '#777777',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >
                        Your campus,  Your community
                    </Typography>
                </Box>

                <Box sx={{ textAlign: 'center', mb: 3 }}>
                    <Typography variant='h5'
                        sx={{
                            fontWeight: 700,
                            color: 'grey',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >
                        Create your account
                    </Typography>

                    <Typography variant='body2'
                        sx={{
                            color: '#777777',
                            mt: 1,
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >Join your university community</Typography>
                </Box>
            </Paper>
        </Box>
    )
}