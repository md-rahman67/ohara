import { Box, Paper, TextField, Button, Autocomplete, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import API_URL from '../services/api';

interface University {
    _id: string;
    uniName: string;
};

export default function Register() {
    const [university, setUniversity] = useState<University[]>([]);

    useEffect(() => {
        const fetchUnis = async () => {
            const response = await fetch(`${API_URL}/universities`);
            const data = await response.json();
            setUniversity(data.data);
        };

        fetchUnis();
    }, []);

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

                <Box
                    component='form'
                    onSubmit={(event) => event.preventDefault()}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2
                    }}
                >
                    <TextField
                        label='Full Name'
                        placeholder='Enter your Full name'
                        fullWidth
                        required
                        sx={{
                            backgroundColor: 'white'
                        }}
                    />

                    <TextField
                        label='Email Address'
                        placeholder='Enter your email address'
                        fullWidth
                        required
                        sx={{
                            backgroundColor: 'white'
                        }}
                    />

                    <Autocomplete
                        disablePortal
                        options={university}
                        getOptionLabel={(option) => option.uniName}
                        sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="University" />}
                    />

                    <TextField
                        label='Password'
                        placeholder='Make a strong password'
                        fullWidth
                        required
                        sx={{
                            backgroundColor: 'white'
                        }}
                    />

                    <Button
                        type='submit'
                        variant='contained'
                        fullWidth
                    >Create Account</Button>

                </Box>
            </Paper>
        </Box>
    )
}