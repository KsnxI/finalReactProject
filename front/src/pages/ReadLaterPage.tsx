import { Link } from "react-router"
import { imageSrc } from "../api"
import { useReadLaterStore } from "../store/readLaterStore"

export default function ReadLaterPage() {

    const posts = useReadLaterStore(state => state.posts)
    const clearPosts = useReadLaterStore(state => state.clear)
    const removePost = useReadLaterStore(state => state.remove)

    return (
        <div className="flex flex-col gap-y-4">
            <h1 className="text-2xl font-bold">Прочитать позже</h1>

            {posts.length === 0 && <p className="text-gray-500">Пока пусто</p>}

            {posts.length > 0 && (
                <button
                    className="self-start border border-gray-300 rounded px-3 py-1 hover:bg-gray-100"
                    onClick={() => clearPosts()}
                >
                    Очистить всё
                </button>
            )}

            {posts.map(post => (
                <div className="flex gap-x-4 border border-gray-300 rounded-lg p-3" key={post.id}>
                    {post.image_url && (
                        <img className="w-24 h-24 object-cover rounded" src={imageSrc(post.image_url)} alt={post.title} />
                    )}

                    <div className="flex flex-col gap-y-1 grow">
                        <Link className="font-bold hover:underline" to={`/posts/${post.id}`}>{post.title}</Link>
                        <p className="text-gray-600 line-clamp-2">{post.content}</p>
                    </div>

                    <button className="self-start text-red-500 hover:underline" onClick={() => removePost(post.id)}>
                        Удалить
                    </button>
                </div>
            ))}
        </div>
    )
}