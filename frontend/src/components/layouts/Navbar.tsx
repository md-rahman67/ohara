/* title should be what i am selectting line if campus feed then campus feed, if confessions then confessions, if memes then memes, if thoughts then thoughts, if resources then resources, if saved then saved, if your posts then your posts. and search bad and profile icon searchbar in middle, profile icon in right selected feed title in left*/

import { Box, Typography } from "@mui/material";

export default function Navbar() {
    return (
        <Box
            sx={{
                width: '100%',
                height: 64,
                backgroundColor: 'lightgray',
                borderBottom: '1px solid #ccc',
            }}
        >
            <Typography variant="h6">Campus Feed</Typography>
            <Box sx={{ ml: 'auto' }}>
                <Typography variant="body2">Search</Typography>
                <Typography variant="body2">Profile</Typography>
            </Box>
        </Box>
    )
}