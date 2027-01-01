import { Box, TextField, Button, Typography } from "@mui/material";

export default function CreateLink() {
    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
            }} >
            <Typography variant="h6"> Create a Link Post </Typography>
            <TextField label="URL" variant="outlined" fullWidth />
            <TextField label="Description" variant="outlined" fullWidth multiline rows={4} />
            <Button type="submit" variant="contained" color="primary">Submit</Button>

        </Box>
    )
}