import { app } from "@/lib/axios";

export async function logout() {
    await app.post('/user/logout')
}