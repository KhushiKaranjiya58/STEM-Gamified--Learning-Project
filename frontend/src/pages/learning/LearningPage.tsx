import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthProvider'

const cards = [
	{ id: 'science', title: 'Science', tagline: 'Explore amazing facts and concepts.', gradient: 'from-blue-500 to-teal-500', icon: '🧪' },
	{ id: 'technology', title: 'Technology', tagline: 'Discover how tech shapes our world.', gradient: 'from-cyan-500 to-blue-600', icon: '💻' },
	{ id: 'engineering', title: 'Engineering', tagline: 'Build, design, and innovate.', gradient: 'from-emerald-500 to-lime-500', icon: '⚙️' },
	{ id: 'mathematics', title: 'Mathematics', tagline: 'Patterns, logic, and problem-solving.', gradient: 'from-purple-500 to-pink-500', icon: '∏' },
]

export default function LearningPage() {
	const { user } = useAuth()
	const role = user?.role || 'student'
	const isTeacher = role === 'teacher'

	return (
		<div className="space-y-8">
			<div className="text-center space-y-2">
				<h1 className="text-3xl md:text-4xl font-bold">
					{isTeacher ? 'Manage Your STEM Content' : 'Explore the World of STEM!'}
				</h1>
				<p className="text-gray-700">
					{isTeacher 
						? 'Create quizzes, upload videos, and manage learning materials for your students.'
						: 'Learn fascinating concepts and fun facts from each domain.'}
				</p>
			</div>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
				{cards.map((c) => (
					<div key={c.id} className={`group rounded-2xl p-5 bg-gradient-to-br ${c.gradient} text-white shadow-md transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl`}>
						<div className="text-4xl">{c.icon}</div>
						<h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
						<p className="mt-1 text-white/90 text-sm">{c.tagline}</p>
						<div className="mt-4">
							<Link to={`/learning/${c.id}`} className="inline-flex items-center gap-2 rounded-md bg-white/90 px-3 py-1.5 text-gray-900 shadow transition hover:bg-white">
								<span>{isTeacher ? 'Manage Content' : 'Learn More'}</span>
								<span>→</span>
							</Link>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}


