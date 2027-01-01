import { Box, TextField, Button, Typography } from "@mui/material";
import { useState } from "react";
import API_URL from "../../../services/api";
import { useNavigate } from "react-router-dom";

interface ErrSuccNotify {
    setError: (error: string) => void;
    setSuccess: (success: string) => void;
}

interface LinkPost {
    postType: "link";
    link: string;
    text: string;
}

export default function CreateLink({ setError, setSuccess }: ErrSuccNotify) {
    const navigate = useNavigate();
    const [linkPost, setLinkPost] = useState<LinkPost>({
        postType: "link",
        link: "",
        text: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setLinkPost(prev => ({
            ...prev,
            [name]: value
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
                body: JSON.stringify(linkPost)
            });

            const data = await response.json();
            console.log("data: ", data);

            if (!response.ok) {
                setError(data.message || "Failed to create link post");
                return;
            }

            navigate("/your-posts");
            setSuccess(data.message || "Link post created successfully");
            setLinkPost({ postType: "link", link: "", text: "" });

        } catch (error) {
            console.error("Error creating link post:", error);
            setError("Failed to create link post. Please try again.");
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
            <Typography variant="h6"> Create a Link Post </Typography>
            <TextField label="URL"
                variant="outlined"
                value={linkPost.link}
                onChange={handleChange}
                name="link"
                fullWidth
            />
            <TextField label="Description"
                variant="outlined"
                value={linkPost.text}
                name="text"
                onChange={handleChange}
                fullWidth
                multiline
                rows={4}
            />
            <Button type="submit"
                variant="contained"
                color="primary"
            >
                Submit
            </Button>

        </Box>
    )
}
