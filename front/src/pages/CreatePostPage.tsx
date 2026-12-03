import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router"
import { api, getErrorMessage } from "../api"
import type { Post } from "../types"

interface PostErrors {
    title?: string
    content?: string
    image?: string
}

const MAX_IMAGE_SIZE = 5 * 1024 * 1024 
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

function validate(title: string, content: string, image: File | null): PostErrors {
    const errors: PostErrors = {}

    if (title.trim().length < 3) {
        errors.title = 'Заголовок минимум 3 символа'
    } else if (title.trim().length > 100) {
        errors.title = 'Заголовок максимум 100 символов'
    }

    if (content.trim().length < 10) {
        errors.content = 'Текст минимум 10 символов'
    }

    if (image) {
        if (!ALLOWED_TYPES.includes(image.type)) {
            errors.image = 'Допустимы только JPG, PNG, WEBP или GIF'
        } else if (image.size > MAX_IMAGE_SIZE) {
            errors.image = 'Картинка больше 5 МБ'
        }
    }

    return errors
}

export default function CreatePostPage() {

    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [image, setImage] = useState<File | null>(null)
    const [errors, setErrors] = useState<PostErrors>({})
    const [serverError, setServerError] = useState<string | null>(null)
    const [pending, setPending] = useState(false)

    const preview = useMemo(() => image ? URL.createObjectURL(image) : null, [image])

    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview)
        }
    }, [preview])

    async function handleSubmit(event: React.SubmitEvent) {
        event.preventDefault()
        setServerError(null)

        const validationErrors = validate(title, content, image)
        setErrors(validationErrors)

        if (Object.keys(validationErrors).length > 0) return

        const formData = new FormData()
        formData.append('title', title.trim())
        formData.append('content', content.trim())
        if (image) {
            formData.append('image', image)
        }

        setPending(true)

        try {
            const post = await api.post<Post>('posts', { body: formData }).json()
            navigate(`/posts/${post.id}`)
        } catch (err) {
            setServerError(getErrorMessage(err))
        } finally {
            setPending(false)
        }
    }

    return (
        <form className="flex flex-col max-w-xl mx-auto gap-y-4" onSubmit={(e) => handleSubmit(e)} noValidate>
            <h1 className="text-2xl font-bold">Новый пост</h1>

            <div className="flex flex-col gap-y-1">
                <input
                    className="border border-gray-300 rounded px-3 py-2"
                    value={title}
                    onInput={(e) => setTitle(e.currentTarget.value)}
                    type="text"
                    placeholder="Заголовок"
                />
                {errors.title && <p className="text-sm text-red-500">{errors.title}</p>}
            </div>

            <div className="flex flex-col gap-y-1">
                <textarea
                    className="border border-gray-300 rounded px-3 py-2 min-h-40"
                    value={content}
                    onInput={(e) => setContent(e.currentTarget.value)}
                    placeholder="Текст поста"
                />
                {errors.content && <p className="text-sm text-red-500">{errors.content}</p>}
            </div>

            <div className="flex flex-col gap-y-2">
                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={(e) => setImage(e.currentTarget.files?.[0] ?? null)}
                />
                {errors.image && <p className="text-sm text-red-500">{errors.image}</p>}

                {preview && (
                    <div className="flex flex-col gap-y-2">
                        <img className="max-h-64 object-contain rounded border border-gray-300" src={preview} alt="Предпросмотр" />
                        <button
                            className="self-start text-sm text-red-500 hover:underline"
                            type="button"
                            onClick={() => setImage(null)}
                        >
                            Убрать картинку
                        </button>
                    </div>
                )}
            </div>

            {serverError && <p className="text-red-500">{serverError}</p>}

            <button
                className="bg-blue-600 text-white rounded px-3 py-2 hover:bg-blue-700 disabled:opacity-50"
                disabled={pending}
            >
                {pending ? 'Публикуем...' : 'Опубликовать'}
            </button>
        </form>
    )
}