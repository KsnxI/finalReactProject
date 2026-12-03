import { Navigate, Outlet } from "react-router";
import { getToken } from "../api";
export default function PrivateRoute() {
    if (!getToken()) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}