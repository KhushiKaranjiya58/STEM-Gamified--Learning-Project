import { Link } from 'react-router-dom'
import { stemCategories } from './stemData'

export default function MainCategoriesPage() {
	return (
		<div className="space-y-6">
			<h1 className="text-2xl md:text-3xl font-bold">STEM Games</h1>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
				{stemCategories.map((c) => (
					<Link
						key={c.id}
						to={`/games/${c.id}`}
						className={`group relative rounded-xl p-6 text-white bg-gradient-to-br ${c.colorFrom} ${c.colorTo} shadow hover:shadow-lg transition transform hover:-translate-y-0.5`}
						style={{ cursor: 'pointer' }}
					>
						<div className="text-xl font-semibold">{c.title}</div>
						<div className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/30 transition" />
					</Link>
				))}
			</div>
		</div>
	)
}


