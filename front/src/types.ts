
export interface User {
    id: number
    username: string
    is_admin: boolean
}

export interface LoginRespons {
    access_token: string
    token_type: string
}


export interface Post {
    id: number
    title: string
    content: string
    image_url: string | null
    created_at: string
    author_username: string
}


export type AsyncState<T> =
    | { status: 'loading' }
    | { status: 'error', message: string }
    | { status: 'success', data: T }