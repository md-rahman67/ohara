import { useEffect, useState, useRef } from "react";
import PostCard, { type Post } from "../components/posts/PostCard";
import API_URL from "../services/api";
import { Outlet, Link } from "react-router-dom";

import { Typography, Box, Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import EditPostDialog from "../components/posts/EditPostDialog";

interface LoginNotify {
    setError: (message: string | null) => void;
    setSuccess: (message: string | null) => void;
}

interface PostsResponse {
    message: string;
    currentPage: number;
    limit: number;
    totalPosts: number;
    hasNextPage: boolean;
    allPosts: Post[];
}

export default function Home({ setError, setSuccess }: LoginNotify) {

    const [posts, setPosts] = useState<Post[]>([]);
    const [page, setPage] = useState<number>(1);
    const [hasNextPage, setHasNextPage] = useState<boolean>(true);
    const [loading, setLoading] = useState<boolean>(false);
    const [editingPost, setEditingPost] = useState<Post | null>(null);
    const [deletingPost, setDeletingPost] = useState<Post | null>(null);
    const [deleting, setDeleting] = useState<boolean>(false);

    const observerRef = useRef<HTMLDivElement | null>(null);

    const openDeleteDialog = (post: Post) => {
        setDeletingPost(post);
    };

    const closeDeleteDialog = () => {
        if (deleting) {
            return;
        }

        setDeletingPost(null);
    };

    const handleDelete = async () => {
        if (!deletingPost) {
            return;
        }

        setDeleting(true);

        try {
            const postId = deletingPost._id;
            const url = `${API_URL}/posts/${postId}`;

            const response = await fetch(url, {
                method: "DELETE",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to delete post");
                return;
            }

            setPosts((currentPosts) => {
                const postsWithoutDeletedPost = currentPosts.filter((post) => {
                    return post._id !== postId;
                });

                return postsWithoutDeletedPost;
            });

            setSuccess(data.message || "Post deleted successfully");
            setDeletingPost(null);
        } catch (error) {
            console.error("Error deleting post:", error);
            setError("Failed to delete post. Please try again.");
        } finally {
            setDeleting(false);
        }
    };

    useEffect(() => {

        const fetchPosts = async () => {
            try {
                setLoading(true);

                const response = await fetch(
                    `${API_URL}/users/all-posts/?page=${page}`,
                    {
                        method: "GET",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json",
                        }
                    }
                );

                const data: PostsResponse = await response.json();
                // console.log("API: ", data.currentPage, data.hasNextPage, data.totalPosts, data.allPosts.length);

                if (!response.ok) {
                    setError(data.message || "Failed to fetch posts");
                    return;
                }

                setPosts(prevPosts => {
                    const oldIds = new Set(prevPosts.map(p => p._id));
                    const newPosts = data.allPosts.filter(p => !oldIds.has(p._id));
                    return [...prevPosts, ...newPosts];
                });

                setHasNextPage(data.hasNextPage);

                if (page === 1) {
                    setSuccess("Posts fetched successfully");
                }

            } catch (error) {
                setError("Something went wrong while fetching posts");
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();

    }, [page]);


    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                // console.log(entry.isIntersecting, hasNextPage, loading, page);

                if (entry.isIntersecting && hasNextPage && !loading) {
                    setPage(prev => prev + 1);
                }
            },
            {
                root: null,
                rootMargin: "200px",
                threshold: 0,
            }
        );

        const target = observerRef.current;

        if (target) {
            observer.observe(target);
        }

        return () => {
            observer.disconnect();
        };

    }, [hasNextPage, loading]);


    return (
        <Box>

            <Typography variant="h4" gutterBottom>
                Your Posts
            </Typography>

            {posts.length === 0 && (
                <Box>

                    <Typography variant="h6">
                        You haven't posted anything yet!
                    </Typography>

                    <Typography>
                        What would you like to share with your campus?
                    </Typography>

                </Box>
            )}

            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    flexWrap: "wrap",
                    my: 3
                }}
            >

                <Button
                    component={Link}
                    to="t-thought"
                    variant="outlined"
                >
                    Thought
                </Button>

                <Button
                    component={Link}
                    to="t-confession"
                    variant="outlined"
                >
                    Confession
                </Button>

                <Button
                    component={Link}
                    to="t-meme"
                    variant="outlined"
                >
                    Meme
                </Button>

                <Button
                    component={Link}
                    to="t-resource"
                    variant="outlined"
                >
                    Resource
                </Button>

            </Box>

            <Outlet />

            {posts.map((post) => (
                <PostCard
                    key={post._id}
                    post={post}
                    onEdit={() => setEditingPost(post)}
                    onDelete={() => openDeleteDialog(post)}
                />
            ))}

            {editingPost && (
                <EditPostDialog
                    post={editingPost}
                    open={Boolean(editingPost)}
                    onClose={() => setEditingPost(null)}
                    onSave={(updatedPost) => {
                        setPosts(currentPosts => currentPosts.map(post =>
                            post._id === updatedPost._id ? updatedPost : post
                        ));
                    }}
                    setError={setError}
                    setSuccess={setSuccess}
                />
            )}

            <Dialog
                open={Boolean(deletingPost)}
                onClose={closeDeleteDialog}
            >
                <DialogTitle>Delete this post? This cannot be undone.</DialogTitle>
                <DialogActions>
                    <Button
                        onClick={closeDeleteDialog}
                        disabled={deleting}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleDelete}
                        color="error"
                        variant="contained"
                        disabled={deleting}
                    >
                        {deleting ? "Deleting..." : "Delete"}
                    </Button>
                </DialogActions>
            </Dialog>

            <div ref={observerRef}>
                {loading && <p>Loading more posts...</p>}

                {!hasNextPage && posts.length > 0 && (
                    <p>No more posts!</p>
                )}
            </div>

        </Box>
    );
}
