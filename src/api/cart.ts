// src/api/cart.ts
import type { CartItem } from "./types";

const API_URL = "http://127.0.0.1:8000/cart";

function getAuthHeader(): Record<string, string> {
    const token = localStorage.getItem("access_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
}

async function fetchJSON<T>(url: string, options?: RequestInit): Promise<T> {
    const res = await fetch(url, options);
    if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `Request failed: ${res.status}`);
    }
    return res.json() as Promise<T>;
}

// Get all cart items
export async function getCart(): Promise<CartItem[]> {
    const headers: HeadersInit = { ...getAuthHeader() };
    return fetchJSON<CartItem[]>(`${API_URL}/`, { headers });
}

// Add product to cart
export async function addToCart(
    productId: number,
    quantity = 1
): Promise<CartItem> {
    const headers: HeadersInit = {
        "Content-Type": "application/json",
        ...getAuthHeader(),
    };
    return fetchJSON<CartItem>(`${API_URL}/`, {
        method: "POST",
        headers,
        body: JSON.stringify({ product_id: productId, quantity }),
    });
}

// Update quantity
export async function updateCartItem(
    itemId: number,
    quantity: number
): Promise<CartItem> {
    const headers: HeadersInit = {
        "Content-Type": "application/json",
        ...getAuthHeader(),
    };
    return fetchJSON<CartItem>(`${API_URL}/${itemId}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ quantity }),
    });
}

// Remove one
export async function removeCartItem(itemId: number): Promise<{ message: string }> {
    const headers: HeadersInit = { ...getAuthHeader() };
    return fetchJSON<{ message: string }>(`${API_URL}/${itemId}`, {
        method: "DELETE",
        headers,
    });
}

// Clear all
export async function clearCart(): Promise<{ message: string }> {
    const headers: HeadersInit = { ...getAuthHeader() };
    return fetchJSON<{ message: string }>(`${API_URL}/`, {
        method: "DELETE",
        headers,
    });
}
