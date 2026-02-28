import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { auth, db, isFirebaseConfigured } from '../firebase'
import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'

type UserRole = 'student' | 'teacher'

type AuthUser = {
    uid: string
    email: string
    name: string
    role: UserRole
}

type AuthContextType = {
    user: AuthUser | null
    loading: boolean
    signup: (params: { name: string; email: string; password: string; role: UserRole }) => Promise<void>
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// localStorage-based auth (fallback when Firebase isn't available)
const STORAGE_KEY = 'stem_app_users'
const SESSION_KEY = 'stem_app_session'

interface LocalUser {
    email: string
    password: string
    name: string
    role: UserRole
    uid: string
}

function getLocalUsers(): Record<string, LocalUser> {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        return stored ? JSON.parse(stored) : {}
    } catch {
        return {}
    }
}

function saveLocalUsers(users: Record<string, LocalUser>) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

function getLocalSession(): AuthUser | null {
    try {
        const stored = sessionStorage.getItem(SESSION_KEY)
        return stored ? JSON.parse(stored) : null
    } catch {
        return null
    }
}

function saveLocalSession(user: AuthUser | null) {
    if (user) {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(user))
    } else {
        sessionStorage.removeItem(SESSION_KEY)
    }
}

// Check if Firebase is actually working
async function testFirebaseConnection(): Promise<boolean> {
    if (!isFirebaseConfigured || !auth) return false
    try {
        // Check if auth object exists and has the necessary structure
        const authObj = auth as any
        if (!authObj?._delegate) return false
        
        // If we're in emulator mode, assume Firebase might not be available
        // and let the first operation determine if it works
        return true
    } catch {
        return false
    }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<AuthUser | null>(null)
    const [loading, setLoading] = useState(true)
    const [useLocalStorage, setUseLocalStorage] = useState(false)

    useEffect(() => {
        const initAuth = async () => {
            // Always check localStorage first for existing session
            const session = getLocalSession()
            if (session) {
                setUser(session)
                setUseLocalStorage(true)
                setLoading(false)
                console.info('[auth] Restored session from localStorage')
                return
            }

            // If Firebase is not configured, use localStorage immediately
            if (!isFirebaseConfigured || !auth) {
                setUseLocalStorage(true)
                setLoading(false)
                console.info('[auth] Using localStorage (Firebase not configured)')
                return
            }

            // Try Firebase, but if it fails, fall back to localStorage
            let firebaseInitialized = false
            let timeoutId: NodeJS.Timeout | null = null
            
            try {
                const unsub = onAuthStateChanged(auth, async (fbUser) => {
                    firebaseInitialized = true
                    if (timeoutId) clearTimeout(timeoutId)
                    
                    if (!fbUser) {
                        setUser(null)
                        setLoading(false)
                        return
                    }
                    try {
                        const ref = doc(db, 'users', fbUser.uid)
                        const snap = await getDoc(ref)
                        const data = snap.data() as Partial<AuthUser> | undefined
                        const name = fbUser.displayName || data?.name || ''
                        const role = (data?.role as UserRole) || 'student'
                        const userData = { uid: fbUser.uid, email: fbUser.email || '', name, role }
                        setUser(userData)
                    } catch (error) {
                        console.warn('[auth] Firebase error, falling back to localStorage', error)
                        setUseLocalStorage(true)
                    } finally {
                        setLoading(false)
                    }
                })
                
                // Set a timeout - if Firebase doesn't respond quickly, use localStorage
                timeoutId = setTimeout(() => {
                    if (!firebaseInitialized) {
                        console.info('[auth] Firebase timeout, using localStorage')
                        setUseLocalStorage(true)
                        setLoading(false)
                    }
                }, 1000)
            } catch (error) {
                console.warn('[auth] Firebase initialization failed, using localStorage', error)
                setUseLocalStorage(true)
                setLoading(false)
            }
        }

        initAuth()
    }, [])

    const signup: AuthContextType['signup'] = async ({ name, email, password, role }) => {
        if (useLocalStorage || !isFirebaseConfigured) {
            // Use localStorage
            const users = getLocalUsers()
            if (users[email]) {
                throw new Error('An account with this email already exists')
            }
            const uid = `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
            const newUser: LocalUser = { email, password, name, role, uid }
            users[email] = newUser
            saveLocalUsers(users)
            
            const userData: AuthUser = { uid, email, name, role }
            setUser(userData)
            saveLocalSession(userData)
            return
        }

        // Try Firebase
        try {
            const cred = await createUserWithEmailAndPassword(auth, email, password)
            await updateProfile(cred.user, { displayName: name })
            const ref = doc(db, 'users', cred.user.uid)
            await setDoc(ref, { uid: cred.user.uid, email, name, role })
            const userData: AuthUser = { uid: cred.user.uid, email, name, role }
            setUser(userData)
        } catch (error: any) {
            // If Firebase fails, fall back to localStorage
            if (error?.code === 'auth/network-request-failed' || error?.code === 'auth/unavailable') {
                console.warn('[auth] Firebase unavailable, using localStorage fallback')
                setUseLocalStorage(true)
                const users = getLocalUsers()
                if (users[email]) {
                    throw new Error('An account with this email already exists')
                }
                const uid = `local_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
                const newUser: LocalUser = { email, password, name, role, uid }
                users[email] = newUser
                saveLocalUsers(users)
                
                const userData: AuthUser = { uid, email, name, role }
                setUser(userData)
                saveLocalSession(userData)
            } else {
                throw new Error(error?.message || 'Failed to create account. Please try again.')
            }
        }
    }

    const login: AuthContextType['login'] = async (email, password) => {
        if (useLocalStorage || !isFirebaseConfigured) {
            // Use localStorage
            const users = getLocalUsers()
            const localUser = users[email]
            if (!localUser || localUser.password !== password) {
                throw new Error('Invalid email or password')
            }
            const userData: AuthUser = { uid: localUser.uid, email: localUser.email, name: localUser.name, role: localUser.role }
            setUser(userData)
            saveLocalSession(userData)
            return
        }

        // Try Firebase
        try {
            const cred = await signInWithEmailAndPassword(auth, email, password)
            const ref = doc(db, 'users', cred.user.uid)
            const snap = await getDoc(ref)
            const data = snap.data() as { name?: string; role?: UserRole } | undefined
            const name = cred.user.displayName || data?.name || ''
            const role = (data?.role as UserRole) || 'student'
            const userData: AuthUser = { uid: cred.user.uid, email: cred.user.email || email, name, role }
            setUser(userData)
        } catch (error: any) {
            // If Firebase fails, try localStorage
            if (error?.code === 'auth/network-request-failed' || error?.code === 'auth/unavailable') {
                console.warn('[auth] Firebase unavailable, trying localStorage')
                const users = getLocalUsers()
                const localUser = users[email]
                if (!localUser || localUser.password !== password) {
                    throw new Error('Invalid email or password')
                }
                setUseLocalStorage(true)
                const userData: AuthUser = { uid: localUser.uid, email: localUser.email, name: localUser.name, role: localUser.role }
                setUser(userData)
                saveLocalSession(userData)
            } else {
                throw new Error(error?.message || 'Invalid email or password')
            }
        }
    }

    const logout = async () => {
        if (!useLocalStorage && isFirebaseConfigured && auth) {
            try {
                await signOut(auth)
            } catch (error) {
                console.warn('[auth] Firebase logout failed', error)
            }
        }
        setUser(null)
        saveLocalSession(null)
    }

    const value = useMemo(() => ({ user, loading, signup, login, logout }), [user, loading])
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}


