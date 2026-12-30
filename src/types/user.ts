export type User = {
    id: number
    firstName: string
    lastName: string
    email: string
    image: string
}

export type UserResponse = {
    users: User[]
    total: number
    skip: number
    limit: number
}