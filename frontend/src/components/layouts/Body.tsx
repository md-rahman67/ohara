import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./SideBar";
import Navbar from "./Navbar";

export default function Body() {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <Navbar />
                <Box component="main" sx={{ flex: 1, border: "3px solid green" }}>
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}