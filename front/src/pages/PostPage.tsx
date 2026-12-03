import { Link, useParams } from "react-router"
import { imageSrc } from "../api"
import RequestStatus from "../components/RequestStatus"
import { useFetch } from "../hooks/useFetch"
import type { Post } from "../types"
import NotFoundPage from "./NotFoundPage"

function PostView({ id }: { id: string }) {

    const state = useFetch<Post>(`/posts/${id}`)

    return (
        <div className="flex flex-col gap-y-4">
            <Link className="text-blue-600 hover:underline" to="/">← Ко всем постам</Link>

            <RequestStatus state={state}>
                {(post) => (
                    <article className="flex flex-col gap-y-4">
                        <h1 className="text-3xl font-bold">{post.title}</h1>

                        <p className="text-sm text-gray-500">
                            {post.author_username}, {new Date(post.created_at).toLocaleString('ru-RU')}
                        </p>

                        {post.image_url && (
                            <img className="w-full rounded-lg" src={imageSrc(post.image_url)} alt={post.title} />
                        )}

                        <p className="whitespace-pre-wrap">{post.content}</p>
                    </article>
                )}
            </RequestStatus>
        </div>
    )
}

export default function PostPage() {


    const { id } = useParams<{ id: string }>()


    if (!id || !/^\d+$/.test(id)) {
        return <NotFoundPage />
    }

    return <PostView id={id} />
}