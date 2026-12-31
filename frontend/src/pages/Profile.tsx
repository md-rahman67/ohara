import API_URL from "../services/api";
import { Box, Paper, Typography, Button, TextField } from "@mui/material"
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const navigate = useNavigate();
    const [data, setData] = useState({});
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
                </Typography>
                <TextField
                    label="Name"
                    fullWidth
                    margin="normal"
                />
                <TextField
                    label="Email"
                    fullWidth
                    margin="normal"
                />
                <Button variant="contained" color="primary">
                    Update Profile
                </Button>
            </Paper>
        </Box>
    )
}