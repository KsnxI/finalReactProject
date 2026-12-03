import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import Header from "../components/UI/Header";
import { useAuthStore } from "../store/authStore";
import { getToken } from "../api";

export default function MainLayout() {

    const checkAuth = useAuthStore(state => state.checkAuth)
    const navigate = useNavigate()

    useEffect(() => {
        async function restoreSession() {
            if (!getToken()) return
            const ok = await checkAuth()
            if (!ok) navigate('/login')
        }
        restoreSession()
    }, [checkAuth, navigate])

    return (
        <div>
            <Header />
            <main className="max-w-3xl mx-auto p-4"><Outlet /></main>
            <footer></footer>
        </div>
    )
}