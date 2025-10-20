import { app } from "@/lib/axios"

interface EditProfileRequest {
    id: string
    email: string,
    name: string,
    phone: string
}

export async function editProfile(data: EditProfileRequest) {
    const response = await app.put('/me', data)
    return response.data
}