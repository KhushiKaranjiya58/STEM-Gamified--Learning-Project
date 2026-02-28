import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

export default function Signup() {
    const { signup, user } = useAuth()
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [role, setRole] = useState<'student' | 'teacher'>('student')
    const [parentsName, setParentsName] = useState('')
    const [phone, setPhone] = useState('')
    const [studentClass, setStudentClass] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (user) navigate('/', { replace: true })
    }, [user, navigate])

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        if (password !== confirm) {
            setError('Passwords do not match')
            return
        }
        if (password.length < 6) {
            setError('Password must be at least 6 characters')
            return
        }
        if (role === 'student' && (!parentsName || !phone || !studentClass)) {
            setError('Please fill in all student information (Parents name, Phone, Class)')
            return
        }
        setLoading(true)
        try {
            await signup({ name, email, password, role })
            // Save student-specific info to localStorage
            if (role === 'student') {
                const studentInfo = {
                    parentsName: parentsName.trim(),
                    phone: phone.trim(),
                    class: studentClass.trim(),
                }
                try {
                    // Wait a bit for user to be saved in localStorage
                    await new Promise(resolve => setTimeout(resolve, 400))
                    // Try multiple ways to get the user ID
                    let uid: string | null = null
                    
                    // Method 1: From session
                    const session = JSON.parse(localStorage.getItem('stem_app_session') || 'null')
                    if (session && session.uid) {
                        uid = session.uid
                    }
                    
                    // Method 2: From users list
                    if (!uid) {
                        const users = JSON.parse(localStorage.getItem('stem_app_users') || '{}')
                        if (users[email] && users[email].uid) {
                            uid = users[email].uid
                        }
                    }
                    
                    // Method 3: From current user context (if available)
                    if (!uid && user && user.uid) {
                        uid = user.uid
                    }
                    
                    if (uid) {
                        localStorage.setItem(`student_${uid}`, JSON.stringify(studentInfo))
                    } else {
                        console.warn('Could not find user ID to save student info')
                    }
                } catch (e) {
                    console.error('Error saving student info:', e)
                }
            }
            // Wait a moment for state to update, then navigate
            await new Promise(resolve => setTimeout(resolve, 200))
            navigate('/', { replace: true })
        } catch (err: any) {
            setError(err?.message || 'Signup failed')
            setLoading(false)
        }
    }

    return (
        <div className="mx-auto max-w-md rounded-xl border border-white/60 bg-white/90 p-6 shadow">
            <h1 className="mb-4 text-2xl font-semibold">Create account</h1>
            {error && <div className="mb-3 rounded-md bg-red-50 p-3 text-sm text-red-700">{error}</div>}
            <form onSubmit={onSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium">Full name</label>
                    <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium">Email</label>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-medium">Password</label>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-medium">Confirm password</label>
                        <input value={confirm} onChange={(e) => setConfirm(e.target.value)} type="password" required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                    </div>
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium">Role</label>
                    <select value={role} onChange={(e) => setRole(e.target.value as any)} className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500">
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                    </select>
                </div>
                {role === 'student' && (
                    <>
                        <div>
                            <label className="mb-1 block text-sm font-medium">Parents/Guardian Name *</label>
                            <input value={parentsName} onChange={(e) => setParentsName(e.target.value)} required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium">Phone Number *</label>
                            <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500" />
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-medium">Class *</label>
                            <select value={studentClass} onChange={(e) => setStudentClass(e.target.value)} required className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-gray-500">
                                <option value="">Select Class</option>
                                <option value="9th">9th</option>
                                <option value="10th">10th</option>
                                <option value="11th">11th</option>
                                <option value="12th">12th</option>
                            </select>
                        </div>
                    </>
                )}
                <button disabled={loading} className="w-full rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 font-medium text-white shadow disabled:opacity-60">
                    {loading ? 'Creating…' : 'Create account'}
                </button>
            </form>
            <p className="mt-4 text-sm text-gray-700">
                Have an account? <Link to="/login" className="text-blue-600">Log in</Link>
            </p>
        </div>
    )
}


