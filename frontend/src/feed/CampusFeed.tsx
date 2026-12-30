import { useEffect, useState } from "react";
import PostCard, { type Post } from "../components/posts/PostCard";
import API_URL from "../services/api";

export default function Home() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [error, setError] = useState("");

    useEffect(() => {
        fetch(`${API_URL}/posts`, { credentials: "include" })
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((data) => setPosts(data.allPosts))
            .catch(() => setError("Posts load nahi hue"));
    }, []);

    if (error) return <p>{error}</p>;

    return <>{posts.map((post) => <PostCard key={post._id} post={post} />)}</>;
}