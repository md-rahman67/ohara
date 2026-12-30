
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layouts/SideBar";
import Navbar from "../components/layouts/Navbar";

export default function Home() {
    return (
        <Box
            sx={{
                display: "flex",
                height: "100vh",
                overflow: "hidden",
            }}
        >
            {/* Left Sidebar */}
            <Sidebar />

            {/* Right Section */}
            <Box
                sx={{
                    flex: 1,
                    minWidth: 0,
                    height: "100vh",
                    display: "flex",
                    flexDirection: "column",
                }}
            >
                {/* Navbar */}
                <Navbar />

                {/* Scrollable Main Content */}
                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        minHeight: 0,
                        overflowY: "auto",
                        overflowX: "hidden",
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}
