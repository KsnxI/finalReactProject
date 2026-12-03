import ky, { isHTTPError } from "ky";

export const API_URL = 'http://127.0.0.1:8000'

const TOKEN_KEY = 'token'

export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token)
}

export function removeToken() {
    localStorage.removeItem(TOKEN_KEY)
}


let isRedirecting = false


export const api = ky.create({
    baseUrl: API_URL,
    retry: 0,
    hooks: {
        beforeRequest: [
            ({ request }) => {
                const token = getToken()

                if (token) {
                    request.headers.set('Authorization', `Bearer ${token}`)
                }
            }
        ],


        afterResponse: [
            ({ request, response }) => {
                const isLoginRequest = request.url.includes('/auth/login')

                if (response.status === 401 && !isLoginRequest) {
                    removeToken()

                    if (window.location.pathname !== '/login' && !isRedirecting) {
                        isRedirecting = true
                        window.location.assign('/login')
                    }
                }
            }
        ]
    }
})

interface ErrorBody {
    detail?: unknown
}


export function getErrorMessage(error: unknown): string {
    if (isHTTPError<ErrorBody>(error)) {
        const data = error.data

        if (typeof data === 'object' && typeof data.detail === 'string') {
            return data.detail
        }

        if (error.response.status === 422) {
            return 'Данные не прошли проверку на сервере'
        }

        return 'Что-то пошло не так'
    }

    return 'Нет связи с сервером'
}

export function imageSrc(imageUrl: string) {
    return `${API_URL}${imageUrl}`
}