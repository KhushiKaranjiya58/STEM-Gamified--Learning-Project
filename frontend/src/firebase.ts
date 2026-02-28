import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Check for real Firebase credentials
const hasRealCredentials = import.meta.env.VITE_FIREBASE_API_KEY && 
    import.meta.env.VITE_FIREBASE_API_KEY !== 'your_api_key' &&
    import.meta.env.VITE_FIREBASE_API_KEY !== '' &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID &&
    import.meta.env.VITE_FIREBASE_PROJECT_ID !== ''

// Only initialize Firebase if we have REAL credentials
// Don't use fake credentials - they cause API key errors
export const isFirebaseConfigured = hasRealCredentials

let app: import('firebase/app').FirebaseApp | null = null
if (isFirebaseConfigured) {
    const firebaseConfig = {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
    }
    try {
        app = initializeApp(firebaseConfig)
        console.info('[firebase] Initialized with production credentials')
    } catch (e) {
        console.warn('[firebase] initializeApp failed. Check your VITE_FIREBASE_* values.', e)
        app = null
    }
} else {
    console.info('[firebase] No Firebase credentials found. Using localStorage for authentication.')
}

export const auth = app ? getAuth(app) : undefined as unknown as ReturnType<typeof getAuth>
export const db = app ? getFirestore(app) : undefined as unknown as ReturnType<typeof getFirestore>
export const storage = app ? getStorage(app) : undefined as unknown as ReturnType<typeof getStorage>


