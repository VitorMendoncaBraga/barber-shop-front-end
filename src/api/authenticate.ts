import { app } from "@/lib/axios"

interface AuthenticateRequest {
    email: string,
    password: string
}

export async function authenticate(data: AuthenticateRequest) {
    const response = await app.post('/user/authenticate', data)
    return response.data
}