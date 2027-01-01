import { Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API_URL from "../../../services/api";
import { useNavigate } from "react-router-dom";

interface ErrSuccNotify {
    setError: (error: string) => void;
    setSuccess: (success: string) => void;
}

interface ThoughtPost {
    postType: "thought";
    text: string;
}

export default function CreateThought({ setError, setSuccess }: ErrSuccNotify) {
    const navigate = useNavigate();
    const [thoughtPost, setThoughtPost] = useState<ThoughtPost>({
        postType: "thought",
        text: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setThoughtPost(prev => ({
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
                body: JSON.stringify(thoughtPost)
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to create thought post");
                return;
            }

            navigate("/your-posts");
            setSuccess(data.message || "Thought post created successfully");
            setThoughtPost({ postType: "thought", text: "" });

        } catch (error) {
            console.error("Error creating thought post:", error);
            setError("Failed to create thought post. Please try again.");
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
            <Typography variant="h6"> Create a Thought Post </Typography>
            <TextField
                label="Thought"
                variant="outlined"
                value={thoughtPost.text}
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
