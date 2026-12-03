import { useEffect, useState } from "react";
import { api, getErrorMessage } from "../api";
import type { AsyncState } from "../types";

type Result<T> = { url: string, state: Exclude<AsyncState<T>, { status: 'loading' }> }


export function useFetch<T>(url: string): AsyncState<T> {
    const [result, setResult] = useState<Result<T> | null>(null)

    useEffect(() => {
        let cancelled = false

        api.get<T>(url).json()
            .then(data => {
                if (!cancelled) setResult({ url, state: { status: 'success', data } })
            })
            .catch(error => {
                if (!cancelled) setResult({ url, state: { status: 'error', message: getErrorMessage(error) } })
            })


        return () => { cancelled = true }
    }, [url])

    if (result === null || result.url !== url) {
        return { status: 'loading' }
    }

    return result.state
}