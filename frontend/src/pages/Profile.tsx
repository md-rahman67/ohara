import API_URL from "../services/api";
import { Box, Button, Paper, Typography } from "@mui/material"
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

interface ProfileProps {
    setError: (error: string | null) => void;
    setSuccess: (success: string | null) => void;
}

interface profileResponse {
    _id: string;
    name: string;
    email: string;
    universityId: {
        _id: string;
        state: string;
        country: string;
        uniName: string;
        city: string;
        createdAt: string;
        updatedAt: string;
    };
    createdAt: string;
    updatedAt: string;
}

interface profileAPIresponse {
    message: string;
    user: profileResponse;
}

export default function Profile({ setError, setSuccess }: ProfileProps) {
    // const navigate = useNavigate();

    const [profile, setProfile] = useState<profileResponse>({
        _id: "",
        name: "",
        email: "",
        universityId: {
            _id: "",
            state: "",
            country: "",
            uniName: "",
            city: "",
            createdAt: "",
            updatedAt: ""
        },
        createdAt: "",
        updatedAt: ""
    });

    useEffect(() => {
        const fetchProfile = async () => {

            try {
                const response = await fetch(`${API_URL}/users/profile`, {
                    credentials: 'include'
                });

                const data: profileAPIresponse = await response.json();

                if (!response.ok) {
                    setError(data.message || "Failed to fetch profile");
                    return;
                }
                setProfile(data.user);
                setSuccess("Profile loaded successfully");
            } catch (error) {
                setError("Something went wrong while loading your profile");
            }
        }
        fetchProfile();
    }, []);

    const logout = async () => {
        try {
            const response = await fetch(`${API_URL}/auth/logout`, {
                method: 'POST',
                credentials: 'include'
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to logout");
                return;
            }
            // Redirect to login page or perform other actions
            window.location.href = '/login';
        } catch (error) {
            setError("Something went wrong while logging out");
        }
    }
    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh"
            }}
        >
            <Paper
                sx={{
                    p: 4,
                    maxWidth: 400
                }}
            >

                <Typography variant="h5" component="h2" gutterBottom>
                    Profile
                    {profile.name && <span> - {profile.name}</span>}
                    {profile.email && <span> - {profile.email}</span>}
                </Typography>
                <Typography variant="body1" gutterBottom>
                    University: {profile.universityId.uniName}
                </Typography>
                <Typography variant="body1" gutterBottom>
                    City: {profile.universityId.city}
                </Typography>
                <Typography variant="body1" gutterBottom>
                    State: {profile.universityId.state}
                </Typography>
                <Typography variant="body1" gutterBottom>
                    Country: {profile.universityId.country}
                </Typography>
                <Typography variant="body1" gutterBottom>
                    Created At: {profile.universityId.createdAt}
                </Typography>
                <Typography variant="body1" gutterBottom>
                    Updated At: {profile.universityId.updatedAt}
                </Typography>

                <Box sx={{ ml: 2 }}>
                    <Typography variant="body2">
                        <Link to="/logout">
                            <Button variant="contained"
                                color="primary"
                                onClick={logout}
                            >
                                Logout
                            </Button>
                        </Link>
                    </Typography>
                </Box>

            </Paper >
        </Box >
    )
}