import axios from "axios";
import type { Product } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

// Create axios instance
export const api = axios.create({
    baseURL: API_BASE,
    withCredentials: false,
});

function getAuthHeaders() {
    const token = localStorage.getItem("access_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
}
// ---- Public product endpoints ----

// List all products, optionally filtered by category
export async function listPublicProducts(categoryId?: number): Promise<Product[]> {
    const url = categoryId ? `/products/?category_id=${categoryId}` : "/products/";
    const res = await api.get(url);
    return res.data;
}

// Get product by ID
export async function getProductById(id: number): Promise<Product> {
    const res = await api.get(`/products/${id}`);
    return res.data;
}

// ---- Admin endpoints ----

// Add product (admin only)
export async function addProduct(formData: FormData): Promise<Product> {
    const res = await api.post("/admin/products/", formData, {
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "multipart/form-data",
        },
    });
    return res.data;
}

export async function updateProduct(id: number, payload: Partial<Product>): Promise<Product> {
    const res = await api.patch(`/admin/products/${id}`, payload, {
        headers: getAuthHeaders(),
    });
    return res.data;
}

export async function deleteProduct(id: number): Promise<void> {
    await api.delete(`/admin/products/${id}`, {
        headers: getAuthHeaders(),
    });
}
