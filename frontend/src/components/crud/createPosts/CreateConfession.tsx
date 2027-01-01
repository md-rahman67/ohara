import { Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API_URL from "../../../services/api";
import { useNavigate } from "react-router-dom";

interface ErrSuccNotify {
    setError: (error: string) => void;
    setSuccess: (success: string) => void;
}

interface ConfessionPost {
    postType: "confession";
    text: string;
}

export default function CreateConfession({ setError, setSuccess }: ErrSuccNotify) {
    const navigate = useNavigate();
    const [confessionPost, setConfessionPost] = useState<ConfessionPost>({
        postType: "confession",
        text: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setConfessionPost(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch(`${API_URL}/posts`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(confessionPost)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to create confession post");
                return;
            }

            navigate("/your-posts");
            setSuccess(data.message || "Confession post created successfully");
            setConfessionPost({ postType: "confession", text: "" });

        } catch (error) {
            console.error("Error creating confession post:", error);
            setError("Failed to create confession post. Please try again.");
        }
    }

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
            }} >
            <Typography variant="h6"> Create a Confession Post </Typography>
            <TextField
                label="Confession"
                variant="outlined"
                value={confessionPost.text}
                onChange={handleChange}
                name="text"
                fullWidth
                multiline
                rows={4}
            />
            <Button type="submit" variant="contained" color="primary">
                Submit
            </Button>
        </Box>
    )
}
