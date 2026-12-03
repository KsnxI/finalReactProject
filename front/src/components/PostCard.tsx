import { Link } from "react-router";
import { imageSrc } from "../api";
import { useReadLaterStore } from "../store/readLaterStore";
import type { Post } from "../types";

export default function PostCard({ post }: { post: Post }) {

    const addToReadLater = useReadLaterStore(state => state.add)
    const saved = useReadLaterStore(state => state.posts.some(item => item.id === post.id))

    return (
        <article className="border border-gray-300 rounded-lg overflow-hidden">
            {post.image_url && (
                <img className="w-full h-56 object-cover" src={imageSrc(post.image_url)} alt={post.title} />
            )}

            <div className="p-4 flex flex-col gap-y-2">
                <Link className="text-xl font-bold hover:underline" to={`/posts/${post.id}`}>
                    {post.title}
                </Link>

                <p className="text-gray-600 line-clamp-3">{post.content}</p>

                <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{post.author_username}, {new Date(post.created_at).toLocaleDateString('ru-RU')}</span>

                    <button
                        className="border border-gray-300 rounded px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
                        disabled={saved}
                        onClick={() => addToReadLater(post)}
                    >
                        {saved ? 'Сохранено' : 'Читать позже'}
                    </button>
                </div>
            </div>
        </article>
    )
}