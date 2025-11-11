import axios from "axios";
import type { LoginResponse } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

export const api = axios.create({
    baseURL: API_BASE,
    withCredentials: false,
});

// 🔑 Register
export async function registerUser(payload: {
    username: string;
    email: string;
    password: string;
}): Promise<void> {
    await api.post("/users/register", payload);
}

// 🔑 Login
export async function loginUser(payload: {
    email: string;
    password: string;
}): Promise<LoginResponse> {
    const res = await api.post("/users/login", payload);
    localStorage.setItem("token", res.data.access_token);
    return res.data;
}

// 🔒 Auth helpers
export function logoutUser() {
    localStorage.removeItem("token");
}

export function isLoggedIn(): boolean {
    return !!localStorage.getItem("token");
}

export function getAuthHeader() {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
}

// 🧠 Decode token payload (simple base64 decode)
export function getUserFromToken(): { id: number; sub: string; role: string } | null {
    const token = localStorage.getItem("token");
    if (!token) return null;

    try {
        const [, payloadBase64] = token.split(".");
        const decoded = JSON.parse(atob(payloadBase64));
        return decoded;
    } catch {
        return null;
    }
}

// 👑 Check if user is admin
export function isAdmin(): boolean {
    const user = getUserFromToken();
    return user?.role === "admin";
}
