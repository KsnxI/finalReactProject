import { NavLink, Link, useNavigate } from "react-router";
import { useAuthStore } from "../../store/authStore";

export default function UserInfo() {

    const user = useAuthStore(state => state.user)
    const logout = useAuthStore(state => state.logout)
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate('/login')
    }

    if (user) {
        return (
            <div className="flex gap-x-4 items-center">
                <Link to="/profile">{user.username}</Link>
                <button onClick={handleLogout}>🚪</button>
            </div>
        )
    }

    return <NavLink to="/login">Войти</NavLink>
}