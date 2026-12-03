import PostCard from "../components/PostCard"
import RequestStatus from "../components/RequestStatus"
import { useFetch } from "../hooks/useFetch"
import type { Post } from "../types"

export default function HomePage() {

    const state = useFetch<Post[]>('/posts')

    return (
        <div className="flex flex-col gap-y-4">
            <h1 className="text-2xl font-bold">Посты</h1>

            <RequestStatus state={state}>
                {(posts) => posts.length === 0
                    ? <p className="text-gray-500">Постов пока нет</p>
                    : <div className="grid gap-4 sm:grid-cols-2">
                        {posts.map(post => <PostCard key={post.id} post={post} />)}
                    </div>
                }
            </RequestStatus>
        </div>
    )
}