interface ChapterDetailModalProps {
	isOpen: boolean
	onClose: () => void
	chapterTitle: string
	content: {
		overview: string
		keyTopics: string[]
		importantConcepts: string[]
		examples?: string[]
		applications?: string[]
	}
}

export default function ChapterDetailModal({ isOpen, onClose, chapterTitle, content }: ChapterDetailModalProps) {
	if (!isOpen) return null

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
			<div 
				className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-purple-200" 
				onClick={(e) => e.stopPropagation()}
			>
				<div className="flex justify-between items-start mb-6">
					<h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent flex-1">
						{chapterTitle}
					</h2>
					<button 
						onClick={onClose} 
						className="text-gray-500 hover:text-red-600 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-red-50 transition-all duration-200 ml-4"
					>
						&times;
					</button>
				</div>

				<div className="space-y-6">
					{/* Overview Section */}
					<div className="bg-white rounded-lg p-6 shadow-md border-l-4 border-blue-500">
						<h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
							<span className="text-2xl">📖</span>
							Overview
						</h3>
						<p className="text-gray-700 leading-relaxed">{content.overview}</p>
					</div>

					{/* Key Topics Section */}
					<div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 shadow-md">
						<h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
							<span className="text-2xl">🎯</span>
							Key Topics
						</h3>
						<ul className="space-y-2">
							{content.keyTopics.map((topic, index) => (
								<li key={index} className="flex items-start gap-3">
									<span className="text-purple-600 font-bold mt-1">•</span>
									<span className="text-gray-700 flex-1">{topic}</span>
								</li>
							))}
						</ul>
					</div>

					{/* Important Concepts Section */}
					<div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-6 shadow-md">
						<h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
							<span className="text-2xl">💡</span>
							Important Concepts
						</h3>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-3">
							{content.importantConcepts.map((concept, index) => (
								<div key={index} className="bg-white rounded-md p-3 shadow-sm border border-blue-200">
									<span className="text-gray-700">{concept}</span>
								</div>
							))}
						</div>
					</div>

					{/* Examples Section */}
					{content.examples && content.examples.length > 0 && (
						<div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 shadow-md">
							<h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
								<span className="text-2xl">📝</span>
								Examples
							</h3>
							<ul className="space-y-2">
								{content.examples.map((example, index) => (
									<li key={index} className="flex items-start gap-3 bg-white rounded-md p-3 shadow-sm">
										<span className="text-green-600 font-bold mt-1">{index + 1}.</span>
										<span className="text-gray-700 flex-1">{example}</span>
									</li>
								))}
							</ul>
						</div>
					)}

					{/* Applications Section */}
					{content.applications && content.applications.length > 0 && (
						<div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-6 shadow-md">
							<h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
								<span className="text-2xl">🚀</span>
								Real-World Applications
							</h3>
							<ul className="space-y-2">
								{content.applications.map((application, index) => (
									<li key={index} className="flex items-start gap-3">
										<span className="text-orange-600 font-bold mt-1">→</span>
										<span className="text-gray-700 flex-1">{application}</span>
									</li>
								))}
							</ul>
						</div>
					)}
				</div>

				<div className="mt-6 flex justify-end">
					<button
						onClick={onClose}
						className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:opacity-90 shadow-lg font-semibold transition-all duration-200"
					>
						Close
					</button>
				</div>
			</div>
		</div>
	)
}

