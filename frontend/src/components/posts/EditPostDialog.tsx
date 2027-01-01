import { useEffect, useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import type { Post } from "./PostCard";
import API_URL from "../../services/api";

interface EditPostDialogProps {
    post: Post;
    open: boolean;
    onClose: () => void;
    onSave: (post: Post) => void;
    setError: (message: string | null) => void;
    setSuccess: (message: string | null) => void;
}

export default function EditPostDialog({ post, open, onClose, onSave, setError, setSuccess }: EditPostDialogProps) {
    const [text, setText] = useState(post.text ?? "");
    const [link, setLink] = useState(post.link ?? "");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setText(post.text ?? "");
        setLink(post.link ?? "");
    }, [post]);

    const handleSave = async () => {
        setSaving(true);

        try {
            const response = await fetch(`${API_URL}/posts/${post._id}`, {
                method: "PATCH",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(post.postType === "link" ? { text, link } : { text })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to update post");
                return;
            }

            onSave(data.post);
            setSuccess(data.message || "Post updated successfully");
            onClose();
        } catch (error) {
            console.error("Error updating post:", error);
            setError("Failed to update post. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <Dialog open={open} onClose={saving ? undefined : onClose} fullWidth maxWidth="sm">
            <DialogTitle>Edit {post.postType} post</DialogTitle>
            <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: "8px !important" }}>
                {post.postType === "link" && (
                    <TextField
                        label="URL"
                        type="url"
                        value={link}
                        onChange={(event) => setLink(event.target.value)}
                        fullWidth
                    />
                )}
                <TextField
                    label={post.postType === "link" ? "Description" : "Content"}
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    fullWidth
                    multiline
                    minRows={4}
                    required
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} disabled={saving}>Cancel</Button>
                <Button onClick={handleSave} variant="contained" disabled={saving || !text.trim()}>
                    {saving ? "Saving..." : "Save changes"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
