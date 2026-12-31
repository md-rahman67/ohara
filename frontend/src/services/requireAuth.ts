import { redirect } from "react-router-dom";
import API_URL from "./api";

export default async function requireAuth() {
    try {
        const response = await fetch(`${API_URL}/auth/me`, {
            method: "GET",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!response.ok) {
            throw redirect("/login");
        }

        return null; // User is authenticated, no redirect needed
    } catch (error) {
        throw redirect("/login");
    }
}