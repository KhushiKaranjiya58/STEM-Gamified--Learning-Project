import { Link, useParams } from 'react-router-dom'
import { findCategory } from './stemData'

export default function CategoryGamesPage() {
	const { categoryId } = useParams()
	const category = categoryId ? findCategory(categoryId) : undefined

	if (!category) {
		return (
			<div className="space-y-4">
				<p className="text-gray-700">Category not found.</p>
				<Link to="/games" className="text-blue-600 hover:underline">Back to STEM Games</Link>
			</div>
		)
	}

	return (
		<div className="space-y-6">
			<nav className="text-sm text-gray-600">
				<Link to="/games" className="hover:underline">STEM</Link>
				<span className="mx-2">/</span>
				<span>{category.title}</span>
			</nav>
			<h2 className="text-xl md:text-2xl font-semibold">{category.title} Games</h2>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{category.games.length === 0 && (
					<div className="text-gray-600">No games yet. Check back soon!</div>
				)}
				{category.games.map((g) => (
					<Link
						key={g.id}
						to={`/games/${category.id}/${g.id}`}
						className="group rounded-lg border border-white/60 bg-white/80 backdrop-blur p-4 shadow hover:shadow-md transition hover:-translate-y-0.5"
					>
						<div className="text-base font-semibold text-gray-900">{g.name}</div>
						<p className="mt-1 text-sm text-gray-700">{g.description}</p>
					</Link>
				))}
			</div>
		</div>
	)
}


