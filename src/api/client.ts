export const API_BASE = import.meta.env.VITE_API_BASE ?? "http://127.0.0.1:8000";

const TOKEN_KEY = "auth_token";

export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
}

type Method = "GET" | "POST" | "PATCH" | "DELETE";

export async function request<T>(
    path: string,
    options: {
        method?: Method;
        body?: any;
        auth?: boolean;
        isForm?: boolean;
    } = {}
): Promise<T> {
    const url = `${API_BASE}${path}`;
    const headers: Record<string, string> = {};
    let body: BodyInit | undefined;

    if (options.isForm) {
        body = options.body as FormData; // browser auto-sets multipart boundary
    } else if (options.body !== undefined) {
        headers["Content-Type"] = "application/json";
        body = JSON.stringify(options.body);
    }

    if (options.auth) {
        const token = getToken();
        if (token) headers["Authorization"] = `Bearer ${token}`;
    }

    const res = await fetch(url, {
        method: options.method ?? "GET",
        headers,
        body,
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`HTTP ${res.status}: ${text}`);
    }

    return res.json() as Promise<T>;
}
