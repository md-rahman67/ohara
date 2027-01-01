import { useEffect, useState, useRef } from "react";
import PostCard, { type Post } from "../components/posts/PostCard";
import API_URL from "../services/api";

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

    const observerRef = useRef<HTMLDivElement | null>(null);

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
        <>
            <h1>Your Posts</h1>
            {posts.length === 0 ? (
                <div>
                    <h2>Your haven't posted anything yet</h2>
                    <p>Create your first post now.</p>
                </div>
            ) : (
                <div>
                    <p>your have {posts.length} posts.</p>

                    {posts.map(post => (
                        <PostCard key={post._id} post={post} />
                    ))}

                    <div ref={observerRef}>
                        {loading && <p>Loading more posts...</p>}

                        {!hasNextPage && <p>No more posts!</p>}
                    </div>
                </div>
            )};
        </>
    );
}
