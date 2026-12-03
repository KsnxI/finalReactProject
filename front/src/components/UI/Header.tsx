import { Link, NavLink } from "react-router";
import UserInfo from "./UserInfo";

export default function Header() {

    return (
        <header className="flex justify-between items-center p-4 border-b border-gray-200">

            <Link className="text-3xl font-bold" to="/">
                LOGO
            </Link>

            <nav className="flex gap-x-4">
                <NavLink to="/">Главная</NavLink>
                <NavLink to="/posts/new">Создать пост</NavLink>
                <NavLink to="/profile">Профиль</NavLink>
                <NavLink to="/readlater">Почитать позже</NavLink>
            </nav>

            <UserInfo />

        </header>
    )
}