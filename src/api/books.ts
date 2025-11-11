import axios from "axios";
import type { Book } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8000";

export const api = axios.create({
    baseURL: API_BASE,
    withCredentials: false,
});

// List all books
export async function listBooks(): Promise<Book[]> {
    const res = await api.get("/books");
    return res.data;
}

// Get one book by ID
export async function getBookById(id: number): Promise<Book> {
    const res = await api.get(`/books/${id}`);
    return res.data;
}
