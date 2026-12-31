import API_URL from "../services/api";
import { Box, Paper, Typography, Button, TextField } from "@mui/material"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

interface LoginForm {
    email: string;
    password: string
};

interface LoginNotify {
    setError: (message: string | null) => void;
    setSuccess: (message: string | null) => void;
};


export default function Login({ setError, setSuccess }: LoginNotify) {
    const navigate = useNavigate();

    const outlinedPasswordId = React.useId();
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const handleMouseUpPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const [formData, setFormData] = useState<LoginForm>({
        email: '',
        password: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        })
    };

    let result: any;
    const handleLoginSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            result = await response.json();

            console.log(result);

            if (!response.ok) {
                throw new Error(result.message || 'Failed to Login');
            }

            setSuccess(result.message || 'You Logged in successfully');
            navigate('/campus-feed');

            setFormData({
                email: '',
                password: ''
            });

        } catch (error) {
            console.error('Error during Login:', error);
            setError(result.message || 'Failed to login');
        }
    }

    return (
        <>
            <Box
                sx={{
                    minHeight: '100vh',
                    backgroundColor: '#f7f767',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexDirection: 'column',
                    padding: 3
                }}
            >


                <Typography variant="h3"
                    sx={{
                        fontWeight: 'bold',
                        color: '#0511c3',
                        fontFamily: 'Roboto, sans-serif'
                    }}
                >
                    Ohara
                </Typography>

                <Typography variant="body2"
                    sx={{
                        color: '#7074b3',
                        fontFamily: 'Roboto, sans-serif'
                    }}
                >
                    Your Campus, Your Community
                </Typography>

                <Paper elevation={0}
                    sx={{
                        padding: 4,
                        background: '#dcdcdc',
                        border: '1px solid #da0505',
                        textAlign: 'center'
                    }}
                >

                    <Typography variant="h6"
                        sx={{
                            fontWeight: 'bold',
                            color: '#0511c3',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >
                        Welcome Back!
                    </Typography>

                    <Typography variant="body2"
                        sx={{
                            color: '#7074b3',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >
                        Your campus community missed you.
                    </Typography>

                    <Box
                        component='form'
                        onSubmit={handleLoginSubmit}
                        sx={{
                            mt: 2,
                            display: "flex",
                            alignItems: 'center',
                            flexDirection: 'column',
                            gap: 2
                        }}
                    >

                        <TextField
                            label='Email Address'
                            name='email'
                            type='email'
                            placeholder='Enter your email address'
                            value={formData.email}
                            onChange={handleChange}
                            fullWidth
                            required
                            sx={{
                                backgroundColor: 'white'
                            }}
                        />

                        <FormControl sx={{ m: 1, width: '25ch' }} variant="outlined">
                            <InputLabel htmlFor={`${outlinedPasswordId}-input`}>Password</InputLabel>
                            <OutlinedInput
                                id={`${outlinedPasswordId}-input`}
                                name='password'
                                placeholder='Make a strong password'
                                value={formData.password}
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
                        >Login</Button>

                    </Box>

                    <Typography variant="body2"
                        sx={{
                            mt: 2,
                            color: '#7074b3',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    >
                        Don't have an account? <Button onClick={() => navigate('/register')}>Register</Button>
                    </Typography>

                </Paper>
            </Box>
        </>
    )
}