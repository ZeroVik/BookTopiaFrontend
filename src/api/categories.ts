import axios from "axios";
import type { Category } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

const api = axios.create({
    baseURL: API_BASE,
    withCredentials: false,
});

function getAuthHeaders() {
    const token = localStorage.getItem("access_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function listCategories(): Promise<Category[]> {
    const res = await api.get("/categories");
    return res.data;
}

export async function createCategory(payload: { name: string; description?: string }): Promise<Category> {
    const res = await api.post("/categories", payload, {
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
        },
    });
    return res.data;
}

export async function updateCategory(
    id: number,
    payload: Partial<{ name: string; description?: string }>
): Promise<Category> {
    const res = await api.patch(`/categories/${id}`, payload, {
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json",
        },
    });
    return res.data;
}

export async function deleteCategory(id: number): Promise<{ message: string }> {
    const res = await api.delete(`/categories/${id}`, {
        headers: getAuthHeaders(),
    });
    return res.data;
}
