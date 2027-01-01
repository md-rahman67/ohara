// sidebar for the main layout it'll contains Ohara text logo and campus Feed, confessions, memes, thoughts, resources after one break line and saved, your posts.
import { Box, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Sidebar() {
    return (
        <>
            <Box
                sx={{
                    m: 2,
                    width: 250,
                    height: '100%',
                    backgroundColor: '#fdffe8',
                    borderRight: '1px solid #ccc',
                }}
            >
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="h6">Ohara</Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">
                        <Link to={"/campus-feed"}>
                            <button>Campus Feed</button>
                        </Link>
                    </Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">
                        <Link to={"/confession"}>
                            <button>Confessions</button>
                        </Link>
                    </Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">
                        <Link to={"/meme"}>
                            <button>Memes</button>
                        </Link>
                    </Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">
                        <Link to={"/thought"}>
                            <button>Thought of the day</button>
                        </Link>
                    </Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">
                        <Link to={"/resources"}>
                            <button>Resources</button>
                        </Link>
                    </Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">Saved</Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">
                        <Link to={"/your-posts"}>
                            <button>Your Posts</button>
                        </Link>
                    </Typography>
                </Box>

            </Box>
        </>
    )
}