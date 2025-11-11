export interface Category {
    id: number;
    name: string;
    description?: string | null;
}

export interface Product {
    id: number;
    name: string;
    description?: string | null;
    category_id?: number | null;
    price: number;
    stock: number;
    image_url?: string | null;
    type: string;
    category?: Category;
}

export interface Book {
    id: number;
    title: string;
    author: string;
    description?: string | null;
    genre?: string | null;
    category_id?: number | null;
    price: number;
    stock: number;
    image_url?: string | null;
}

export interface CartItem {
    id: number;
    quantity: number;
    total_price: number;
    product: Product;
}

export interface LoginResponse {
    access_token: string;
}
