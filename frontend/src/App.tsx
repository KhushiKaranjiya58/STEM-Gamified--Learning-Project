import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom'
import GravityGame from './features/phaser/GravityGame'
import SampleChart from './features/charts/SampleChart'
import TeacherProfile from './components/TeacherProfile'
import StudentProfile from './components/StudentProfile'
import './i18n'
import MainCategoriesPage from './features/games/MainCategoriesPage'
import CategoryGamesPage from './features/games/CategoryGamesPage'
import IndividualGamePage from './features/games/IndividualGamePage'
import SubjectRoutes from './pages/learning/SubjectRoutes'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { useAuth } from './context/AuthProvider'

function Navigation() {
	const { user, logout } = useAuth()
	
	const handleLogout = async () => {
		try {
			await logout()
			window.location.href = '/'
		} catch (error) {
			console.error('Logout error:', error)
		}
	}
	
	return (
		<nav className="container mx-auto flex items-center justify-between p-4">
			<Link to="/" className="flex items-center gap-2">
				<span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-500 text-white shadow">⚛️</span>
				<span className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">STEM Lab</span>
			</Link>
			<div className="flex flex-wrap items-center gap-4 md:gap-6">
				<NavLink to="/" className={({ isActive }) => `${isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'} px-3 py-1.5 rounded-md transition`}>Home</NavLink>
				<NavLink to="/learning" className={({ isActive }) => `${isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'} px-3 py-1.5 rounded-md transition`}>Learning</NavLink>
				<NavLink to="/games" className={({ isActive }) => `${isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'} px-3 py-1.5 rounded-md transition`}>STEM Games</NavLink>
				<NavLink to="/charts" className={({ isActive }) => `${isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'} px-3 py-1.5 rounded-md transition`}>Charts</NavLink>
				{user ? (
					<>
						<span className="text-sm text-gray-600 px-2">({user.role === 'teacher' ? '👨‍🏫 Teacher' : '👨‍🎓 Student'})</span>
						<button onClick={handleLogout} className="px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700 transition">
							Logout
						</button>
					</>
				) : (
					<>
						<NavLink to="/login" className={({ isActive }) => `${isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'} px-3 py-1.5 rounded-md transition`}>Login</NavLink>
						<NavLink to="/signup" className={({ isActive }) => `${isActive ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-700 hover:bg-white/70 hover:text-gray-900'} px-3 py-1.5 rounded-md transition`}>Sign up</NavLink>
					</>
				)}
			</div>
		</nav>
	)
}

function TeacherDashboard() {
	return (
		<div className="space-y-6">
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<Card title="Upload Learning Material" to="/learning" />
				<Card title="Create Quiz" to="/learning" />
				<Card title="Monitor Students" to="/charts" />
			</div>
			<TeacherProfile />
		</div>
	)
}

function StudentDashboard() {
	return (
		<div className="space-y-6">
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
				<Card title="Play STEM Games" to="/games" />
				<Card title="Access Learning Materials" to="/learning" />
				<Card title="View Progress" to="/charts" />
			</div>
			<StudentProfile />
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

function HomePage() {
	const { user } = useAuth()
	const name = user?.name || user?.email || 'User'
	const role = user?.role || 'student'

	return (
		<div className="p-6 space-y-6">
			{user ? (
				<>
					<div>
						<h1 className="text-2xl font-semibold">Welcome, {name}</h1>
						<p className="text-gray-700">Role: <span className="uppercase">{role}</span></p>
					</div>
					{role === 'teacher' ? <TeacherDashboard /> : <StudentDashboard />}
				</>
			) : (
				<div className="space-y-8">
					<div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden">
						<div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,_#fff,_transparent_40%)]"></div>
						<div className="relative z-10 space-y-4">
							<p className="text-sm uppercase tracking-[0.4em] text-white/70">STEM Learning Platform</p>
							<h1 className="text-4xl md:text-5xl font-bold leading-tight">Discover, Learn &amp; Play with immersive STEM experiences</h1>
							<p className="text-white/90 text-lg md:text-xl max-w-3xl">
								Explore interactive simulations, subject-wise learning tracks, real-time dashboards, and powerful teacher tools — all in one modern platform built for schools, clubs, and curious minds.
							</p>
							<div className="flex flex-wrap gap-4 pt-2">
								<Link
									to="/signup"
									className="inline-flex items-center gap-3 px-6 py-3 bg-white text-blue-600 font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition"
								>
									Get Started
									<span className="text-xl">→</span>
								</Link>
								<Link
									to="/login"
									className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 text-white font-semibold rounded-2xl border border-white/30 hover:bg-white/20 transition"
								>
									Log In
								</Link>
							</div>
						</div>
					</div>

					<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
						{[
							{ title: 'Interactive Learning', desc: 'Phaser games, immersive simulations, and STEM challenges keep curiosity alive.' },
							{ title: 'Teacher Tools', desc: 'Create quizzes, assign videos, track students, and share personalized content instantly.' },
							{ title: 'Insightful Dashboards', desc: 'Progress reports, attendance, and engagement charts tailored for schools.' },
						].map((item) => (
							<div key={item.title} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
								<h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
								<p className="text-gray-600">{item.desc}</p>
							</div>
						))}
					</div>

					<div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
							<div className="space-y-4">
								<h2 className="text-3xl font-bold text-gray-900">Why join STEM Lab?</h2>
								<ul className="space-y-3 text-gray-700">
									<li className="flex items-center gap-3">
										<span className="text-blue-600 text-xl">✓</span>
										<span>Unified portal for Students, Teachers, and Parents</span>
									</li>
									<li className="flex items-center gap-3">
										<span className="text-blue-600 text-xl">✓</span>
										<span>Localized content, multi-language support, and accessibility-first design</span>
									</li>
									<li className="flex items-center gap-3">
										<span className="text-blue-600 text-xl">✓</span>
										<span>Future-ready analytics, AI-assisted recommendations, and real-time collaboration</span>
									</li>
								</ul>
							</div>
							<div className="bg-gradient-to-br from-indigo-500 to-cyan-500 text-white rounded-2xl p-6 shadow-inner space-y-3">
								<h3 className="text-2xl font-semibold">Next steps</h3>
								<p className="text-white/90">Create an account or log in to unlock personalized dashboards, class assignments, and teacher insights.</p>
								<div className="flex flex-wrap gap-3">
									<Link to="/signup" className="px-5 py-2 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-white/90 transition">
										Sign Up
									</Link>
									<Link to="/login" className="px-5 py-2 border border-white/40 rounded-xl hover:bg-white/10 transition">
										Log In
									</Link>
								</div>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

function NotFoundPage() {
	return (
		<div className="p-6">
			<h2 className="text-xl font-semibold">Page not found</h2>
			<Link className="text-blue-600" to="/">Go home</Link>
		</div>
	)
}

export default function App() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-blue-50 via-teal-50 to-purple-100">
			<header className="sticky top-0 z-50 border-b border-white/60 bg-white/90 backdrop-blur shadow-sm">
				<Navigation />
			</header>
			<main className="container mx-auto p-6 pt-16">
				<section className="mb-6">
					<div className="rounded-xl p-6 md:p-8 bg-gradient-to-r from-blue-100 via-teal-100 to-purple-100 border border-white/60 shadow-sm">
						<h1 className="text-2xl md:text-3xl font-bold text-gray-900">Welcome to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">STEM Lab</span></h1>
						<p className="mt-2 text-gray-700 max-w-2xl">Explore learning, visualize data, and play with interactive simulations.</p>
					</div>
				</section>
				<Routes>
					<Route path="/" element={<HomePage />} />
					<Route path="/login" element={<Login />} />
					<Route path="/signup" element={<Signup />} />
					<Route path="/games" element={<MainCategoriesPage />} />
					<Route path="/games/:categoryId" element={<CategoryGamesPage />} />
					<Route path="/games/:categoryId/:gameId" element={<IndividualGamePage />} />
					<Route path="/dashboard" element={<Navigate to="/" replace />} />
					<Route path="/learning/*" element={<SubjectRoutes />} />
					<Route path="/game" element={<GravityGame />} />
					<Route path="/charts" element={<SampleChart />} />
					<Route path="*" element={<NotFoundPage />} />
				</Routes>
			</main>
			<footer className="mt-8 border-t border-white/60 bg-white/70">
				<div className="container mx-auto p-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
					<p>© {new Date().getFullYear()} STEM Project</p>
					<div className="flex items-center gap-4">
						<a className="hover:text-gray-900" href="#">About</a>
						<a className="hover:text-gray-900" href="#">Contact</a>
						<a className="hover:text-gray-900" href="#">Privacy</a>
					</div>
				</div>
			</footer>
		</div>
	)
}


