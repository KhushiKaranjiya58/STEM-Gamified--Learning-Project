import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

export default function Login() {
    const { login, user } = useAuth()
    const navigate = useNavigate()
    const location = useLocation() as { state?: { from?: Location } }

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (user) navigate('/', { replace: true })
    }, [user, navigate])

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)
        try {
            await login(email, password)
            const from = (location.state?.from as any)?.pathname || '/'
            navigate(from, { replace: true })
        } catch (err: any) {
            setError(err?.message || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="mx-auto max-w-md rounded-xl border border-white/60 bg-white/90 p-6 shadow">
            <h1 className="mb-4 text-2xl font-semibold">Log in</h1>
            {error && <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>}
            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium">Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium">Password</label>
                    <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                </div>
                <button disabled={loading} className="w-full rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 font-medium text-white shadow disabled:opacity-60">
                    {loading ? 'Logging in…' : 'Log in'}
                </button>
            </form>
            <p className="mt-4 text-sm text-gray-700">
                No account? <Link to="/signup" className="text-blue-600">Sign up</Link>
            </p>
        </div>
    )
}


