// sidebar for the main layout it'll contains Ohara text logo and campus Feed, confessions, memes, thoughts, resources after one breakline and saved, your posts.
import { Box, Typography } from "@mui/material";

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
                    <Typography variant="body2">Campus Feed</Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">Confessions</Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">Memes</Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">Thoughts</Typography>
                </Box>
                <Box
                    sx={{
                        p: 2,
                        borderBottom: '1px solid #ccc',
                    }}
                >
                    <Typography variant="body2">Resources</Typography>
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
                    <Typography variant="body2">Your Posts</Typography>
                </Box>

            </Box>
        </>
    )
}