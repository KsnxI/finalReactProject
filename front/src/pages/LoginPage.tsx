import { useState } from "react"
import { useNavigate } from "react-router"
import { isHTTPError } from "ky"
import { useAuthStore } from "../store/authStore"

interface LoginErrors {
    username?: string
    password?: string
}


function validate(username: string, password: string): LoginErrors {
    const errors: LoginErrors = {}

    if (username.trim().length < 3) {
        errors.username = 'Логин минимум 3 символа'
    }

    if (password.length < 6) {
        errors.password = 'Пароль минимум 6 символов'
    }

    return errors
}

export default function LoginPage() {

    const login = useAuthStore(state => state.login)
    const navigate = useNavigate()

    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState<LoginErrors>({})
    const [serverError, setServerError] = useState<string | null>(null)
    const [pending, setPending] = useState(false)

    async function handleSubmit(event: React.SubmitEvent) {
        event.preventDefault()
        setServerError(null)

        const validationErrors = validate(username, password)
        setErrors(validationErrors)

        
        if (Object.keys(validationErrors).length > 0) return

        setPending(true)

        try {
            await login(username.trim(), password)
            navigate('/')
        } catch (err) {
            if (isHTTPError(err) && err.response.status === 401) {
                setServerError('Неверное имя или пароль')
            } else {
                setServerError('Ошибка сервера, попробуйте позже')
            }
        } finally {
            setPending(false)
        }
    }

    return (
        <form className="flex flex-col max-w-sm mx-auto gap-y-4" onSubmit={(e) => handleSubmit(e)} noValidate>
            <h1 className="text-2xl font-bold">Вход</h1>

            <div className="flex flex-col gap-y-1">
                <input
                    className="border border-gray-300 rounded px-3 py-2"
                    value={username}
                    onInput={(e) => setUsername(e.currentTarget.value)}
                    type="text"
                    placeholder="Логин"
                />
                {errors.username && <p className="text-sm text-red-500">{errors.username}</p>}
            </div>

            <div className="flex flex-col gap-y-1">
                <input
                    className="border border-gray-300 rounded px-3 py-2"
                    value={password}
                    onInput={(e) => setPassword(e.currentTarget.value)}
                    type="password"
                    placeholder="Пароль"
                />
                {errors.password && <p className="text-sm text-red-500">{errors.password}</p>}
            </div>

            {serverError && <p className="text-red-500">{serverError}</p>}

            <button
                className="bg-blue-600 text-white rounded px-3 py-2 hover:bg-blue-700 disabled:opacity-50"
                disabled={pending}
            >
                {pending ? 'Входим...' : 'Войти'}
            </button>
        </form>
    )
}