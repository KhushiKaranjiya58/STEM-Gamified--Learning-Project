import React, { useEffect, useState } from 'react'
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../firebase'

export default function AuthGate({ children }: { children: React.ReactNode }) {
	const [ready, setReady] = useState(false)
	const [user, setUser] = useState<unknown>(null)

	useEffect(() => {
    if (!isFirebaseConfigured) {
        setReady(true)
        return
    }
    const unsub = onAuthStateChanged(auth, (u) => {
			setUser(u)
			setReady(true)
		})
		return () => unsub()
	}, [])

	if (!ready) {
		return <div className="p-6">Loading...</div>
	}

	if (!user) {
		return (
			<div className="p-6 space-y-4">
				<h2 className="text-xl font-semibold">Sign in</h2>
				<button
					className="px-3 py-2 bg-blue-600 text-white rounded"
					onClick={() => signInWithPopup(auth, new GoogleAuthProvider())}
				>
					Continue with Google
				</button>
			</div>
		)
	}

	return <>{children}</>
}


