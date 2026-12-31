import { Box, Paper, TextField, Button, Autocomplete, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import API_URL from '../services/api';

import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

interface University {
    _id: string;
    uniName: string;
};

interface Formdata {
    name: string;
    email: string;
    universityId: string;
    password: string
}

interface RegisterNotify {
    setError: (message: string | null) => void;
    setSuccess: (message: string | null) => void;
}

export default function Register({ setError, setSuccess }: RegisterNotify) {
    const outlinedPasswordId = React.useId();
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };


    const [university, setUniversity] = useState<University[]>([]);
    const [formdata, setFormData] = useState<Formdata>({
        name: '',
        email: '',
        universityId: '',
        password: ''
    });

    useEffect(() => {
        const fetchUnis = async () => {
            const response = await fetch(`${API_URL}/universities`);
            const data = await response.json();
            setUniversity(data.data);
            console.log(formdata);
        };

        fetchUnis();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData({
            ...formdata,
            [name]: value,
        });
    };

    let result: any;
    const handleSignupSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formdata),
            });

            result = await response.json();
            console.log(result);

            if (!response.ok) {
                throw new Error(result.message || 'Failed to register');
            }

            setSuccess(result.message || 'Account created successfully');

            console.log({
                result: result
            });

            setFormData({
                name: '',
                email: '',
                universityId: '',
                password: ''
            });

        } catch (error) {
            console.error('Error during registration:', error);
            setError(result.message || 'Failed to register');
        }
    }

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

                    onSubmit={handleSignupSubmit}
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2
                    }}
                >
                    <TextField
                        label='Name'
                        name='name'
                        placeholder='Enter your Full name'
                        value={formdata.name}
                        onChange={handleChange}
                        fullWidth
                        required
                        sx={{
                            backgroundColor: 'white'
                        }}
                    />

                    <TextField
                        label='Email Address'
                        name='email'
                        type='email'
                        placeholder='Enter your email address'
                        value={formdata.email}
                        onChange={handleChange}
                        fullWidth
                        required
                        sx={{
                            backgroundColor: 'white'
                        }}
                    />

                    <Autocomplete
                        disablePortal
                        options={university}
                        value={university.find((uni) => uni._id === formdata.universityId) || null}
                        onChange={(_, selectedUniversity) => {
                            setFormData({
                                ...formdata,
                                universityId: selectedUniversity?._id || ''
                            });
                        }}
                        getOptionLabel={(option) => option.uniName}
                        sx={{ width: 300 }}
                        renderInput={(params) => <TextField {...params} label="University" />}
                    />

                    {/* <TextField
                        name='password'
                        type='password'
                        label='Password'
                        placeholder='Make a strong password'
                        fullWidth
                        required
                        sx={{
                            backgroundColor: 'white'
                        }}
                    /> */}

                    <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
                        <InputLabel htmlFor={`${outlinedPasswordId}-input`}>Password</InputLabel>
                        <OutlinedInput
                            id={`${outlinedPasswordId}-input`}
                            name='password'
                            placeholder='Make a strong password'
                            value={formdata.password}
                            onChange={handleChange}
                            fullWidth
                            required
                            sx={{
                                backgroundColor: 'white'
                            }}
                            type={showPassword ? 'text' : 'password'}
                            endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                        aria-label={
                                            showPassword ? 'hide the password' : 'display the password'
                                        }
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        onMouseUp={handleMouseUpPassword}
                                        edge="end"
                                    >
                                        {showPassword ? <VisibilityOff /> : <Visibility />}
                                    </IconButton>
                                </InputAdornment>
                            }
                            label="Password"
                        />
                    </FormControl>

                    <Button
                        type='submit'
                        variant='contained'
                        fullWidth
                    >Create Account</Button>

                </Box>

                <Typography variant="body2"
                    sx={{
                        mt: 2,
                        color: '#7074b3',
                        fontFamily: 'Roboto, sans-serif'
                    }}
                >
                    Already have an account? <Button onClick={() => window.location.href = '/login'}>Login</Button>
                </Typography>
            </Paper>
        </Box>
    )
}
