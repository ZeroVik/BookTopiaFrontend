import { request } from "./client";

export function recommend(query: string) {
    return request<{ recommendation: string }>("/ai/recommend", {
        method: "POST",
        body: { query },
    });
}
