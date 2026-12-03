import PostCard from "../components/PostCard"
import RequestStatus from "../components/RequestStatus"
import { useFetch } from "../hooks/useFetch"
import { useAuthStore } from "../store/authStore"
import type { Post } from "../types"

export default function ProfilePage() {

    const user = useAuthStore(state => state.user)

    
    const state = useFetch<Post[]>('/posts/my')

    return (
        <div className="flex flex-col gap-y-4">
            <h1 className="text-2xl font-bold">Профиль</h1>

            {user && (
                <div>
                    <p>Логин: {user.username}</p>
                    <p>Роль: {user.is_admin ? 'администратор' : 'пользователь'}</p>
                </div>
            )}

            <h2 className="text-xl font-bold">Мои посты</h2>

            <RequestStatus state={state}>
                {(posts) => posts.length === 0
                    ? <p className="text-gray-500">Вы ещё не создали ни одного поста</p>
                    : <div className="grid gap-4 sm:grid-cols-2">
                        {posts.map(post => <PostCard key={post.id} post={post} />)}
                    </div>
                }
            </RequestStatus>
        </div>
    )
}