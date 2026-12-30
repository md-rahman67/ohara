import { useEffect, useState } from "react";
import PostCard, { type Post } from "../components/posts/PostCard";
import API_URL from "../services/api";

interface LoginNotify {
    setError: (message: string | null) => void;
    setSuccess: (message: string | null) => void;
};

export default function Home({ setError, setSuccess }: LoginNotify) {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const fetchPosts = async () => {
            const response = await fetch(`${API_URL}/posts`, {
                method: 'GET',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            const data = await response.json();
            console.log(data);

            if (!response.ok) {
                setError(data.message || "Failed to fetch posts");
                return;
            }

            setPosts(data.allPosts || []);
            setSuccess("Posts fetched successfully");
        };
        fetchPosts();
    }, []);

    return <>{posts.map((post) => <PostCard key={post._id} post={post} />)}</>;
}