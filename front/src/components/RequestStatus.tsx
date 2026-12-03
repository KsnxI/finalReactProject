import type { ReactNode } from "react";
import type { AsyncState } from "../types";

interface Props<T> {
    state: AsyncState<T>
    children: (data: T) => ReactNode
}


export default function RequestStatus<T>({ state, children }: Props<T>) {
    switch (state.status) {
        case 'loading':
            return <p className="text-gray-500">Загрузка...</p>

        case 'error':
            return <p className="text-red-500 border border-red-300 rounded p-3">{state.message}</p>

        case 'success':
            return <>{children(state.data)}</>
    }
}