// import { useEffect, useState } from "react";
// import PostCard, { type post } from "../components/posts/PostCard";
// import API_URL from "../services/api";

// interface LoginNotify {
//     setError: (message: string | null) => void;
//     setSuccess: (message: string | null) => void;
// }

// export default function Confession({ setError, setSuccess }: LoginNotify) {
//     const [post, setPosts] = useState<post[]>([]);

//     useEffect(()=> {
//         try {
//             const fetch = async () => {
//                 const response = await fetch(`${API_URL}/posts/`)
//             } 
//         } catch (error) {
            
//         }
//     })
//     return (
//         <>

//         </>
//     )
// }