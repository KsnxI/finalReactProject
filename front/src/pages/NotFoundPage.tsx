import { Link } from "react-router"

export default function NotFoundPage() {
    return (
        <div className="flex flex-col items-center gap-y-4 py-16">
            <h1 className="text-5xl font-bold">404</h1>
            <p>Страница не найдена</p>
            <Link className="text-blue-600 hover:underline" to="/">На главную</Link>
        </div>
    )
}