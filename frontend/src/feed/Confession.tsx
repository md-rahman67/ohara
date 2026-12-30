import { useEffect, useState } from "react";
import PostCard, { type post } from "../components/posts/PostCard";
import API_URL from "../services/api";

interface LoginProps {
    setError: (message: string | null) => void;
    setSuccess: (message: string | null) => void;
}

export default function Confession({ setError, setSuccess }: LoginProps) {
    const [post, setPosts] = useState<post[]>([]);
    return (
        <>

        </>
    )
}