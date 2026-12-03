import { create } from "zustand";
import type { User, LoginRespons } from "../types";
import { api, getToken, removeToken, setToken } from "../api";

interface AuthStoreType {
    user: User | null,
    login: (username: string, password: string) => Promise<void>
    logout: () => void
    checkAuth: () => Promise<boolean>
}

export const useAuthStore = create<AuthStoreType>((set, get) => ({
    user: null,

    checkAuth: async () => {
        if (!getToken()) {
            set({ user: null })
            return false
        }

        try {
            const resp = await api.get<User>('auth/me').json()
            set({ user: resp })
            return true
        } catch {
            set({ user: null })
            removeToken()
            return false
        }
    },

    login: async (username, password) => {
        const resp = await api.post<LoginRespons>('auth/login', {
            json: { username, password }
        }).json()
        setToken(resp.access_token)
        await get().checkAuth()
    },

    logout: () => {
        set({ user: null })
        removeToken()
    }
}))