import { app } from "@/lib/axios";

export interface User {
    user: {
        id: string,
        name: string,
        email: string,
        phone: string,
        createdAt: string
    }
}

export async function getProfile() {
    const response = await app.get<User>("/user/me")
    return response.data 
}