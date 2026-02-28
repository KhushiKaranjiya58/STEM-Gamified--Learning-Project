import { useAuth } from '../context/AuthProvider'
import { Link } from 'react-router-dom'

function TeacherDashboard() {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <Card title="Upload Learning Material" to="#" />
            <Card title="Create Quiz" to="#" />
            <Card title="Monitor Students" to="#" />
        </div>
    )
}

function StudentDashboard() {
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            <Card title="Play STEM Games" to="/games" />
            <Card title="Access Learning Materials" to="/learning" />
            <Card title="Attempt Quizzes" to="#" />
        </div>
    )
}

function Card({ title, to }: { title: string; to: string }) {
    return (
        <Link to={to} className="block rounded-xl border border-white/60 bg-white/90 p-5 shadow hover:shadow-md">
            <div className="text-lg font-semibold">{title}</div>
            <div className="mt-1 text-sm text-gray-700">Go →</div>
        </Link>
    )
}

export default function Dashboard() {
    const { user } = useAuth()
    const name = user?.name || user?.email || 'User'
    const role = user?.role || 'student'

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold">Welcome, {name}</h1>
                <p className="text-gray-700">Role: <span className="uppercase">{role}</span></p>
            </div>
            {role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />}
        </div>
    )
}


