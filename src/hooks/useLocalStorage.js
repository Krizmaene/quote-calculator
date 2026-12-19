import { useState, useEffect } from 'react'

export default function useLocalStorage(key,initialValue) {
    const [state, setState] = useState(() => {
        try {
            const stored = localStorage.getItem(key)
            return stored ? JSON.parse(stored) : initialValue
        } catch (err) {
            console.error('useLocalStorage read error', err)
            return initialValue
        }
    })

    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(state))
        } catch (err) {
            console.error('useLocalStorage write error', err)
        }
    }, [key, state])

    return [state, setState]
}