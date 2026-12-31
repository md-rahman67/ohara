/* title should be what i am selectting line if campus feed then campus feed, if confessions then confessions, if memes then memes, if thoughts then thoughts, if resources then resources, if saved then saved, if your posts then your posts. and search bad and profile icon searchbar in middle, profile icon in right selected feed title in left*/

import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <Box
            sx={{
                width: '100%',
                height: 64,
                backgroundColor: '#fdffe8',
                borderBottom: '1px solid #ccc',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2
            }}
        >
            <Typography variant="h6">Campus Feed</Typography>
            <Box>
                <Box>

                    <Box sx={{ ml: 2 }}>
                        <Typography variant="body2">
                            <Link to="/profile">
                                <Button variant="contained" color="primary">
                                    Profile
                                </Button>
                            </Link>
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </Box >
    );
}