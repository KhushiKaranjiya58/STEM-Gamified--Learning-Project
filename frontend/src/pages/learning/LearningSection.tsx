import { useMemo, useState } from 'react'
import { useAuth } from '../../context/AuthProvider'
import AddQuizModal from '../../components/AddQuizModal'
import UploadVideoModal from '../../components/UploadVideoModal'
import AddKeyConceptModal from '../../components/AddKeyConceptModal'
import ChapterDetailModal from '../../components/ChapterDetailModal'

const defaultContent: Record<string, { title: string, intro: string, facts: string[], concepts: string[], quiz: { q: string, options: string[], a: number }[], video?: string }> = {
	science: {
		title: 'Explore the Wonders of Science',
		intro: 'Dive into the building blocks of the universe, from atoms to galaxies.',
		facts: ['A teaspoon of neutron star weighs ~6 billion tons.', 'Bananas are slightly radioactive!'],
		concepts: [
			// Physics Chapters
			'Physics - Chapter 1: Mechanics and Motion',
			'Physics - Chapter 2: Forces and Newton\'s Laws',
			'Physics - Chapter 3: Energy and Work',
			'Physics - Chapter 4: Waves and Sound',
			'Physics - Chapter 5: Light and Optics',
			'Physics - Chapter 6: Electricity and Magnetism',
			'Physics - Chapter 7: Thermodynamics',
			'Physics - Chapter 8: Modern Physics',
			// Chemistry Chapters
			'Chemistry - Chapter 1: Atomic Structure',
			'Chemistry - Chapter 2: Chemical Bonding',
			'Chemistry - Chapter 3: States of Matter',
			'Chemistry - Chapter 4: Chemical Reactions',
			'Chemistry - Chapter 5: Acids, Bases, and Salts',
			'Chemistry - Chapter 6: Organic Chemistry Basics',
			'Chemistry - Chapter 7: Periodic Table and Elements',
			'Chemistry - Chapter 8: Chemical Equilibrium',
			// Biology Chapters
			'Biology - Chapter 1: Cell Structure and Function',
			'Biology - Chapter 2: Genetics and Heredity',
			'Biology - Chapter 3: Human Body Systems',
			'Biology - Chapter 4: Plant Biology',
			'Biology - Chapter 5: Ecology and Environment',
			'Biology - Chapter 6: Evolution and Natural Selection',
			'Biology - Chapter 7: Microorganisms',
			'Biology - Chapter 8: Human Health and Diseases',
		],
		quiz: [
			{ q: 'What scatters blue light making the sky appear blue?', options: ['Water vapor', 'Nitrogen and oxygen', 'Dust'], a: 1 },
			{ q: 'Photosynthesis converts…', options: ['Light to sound', 'CO2 + water to glucose + oxygen', 'Oxygen to CO2'], a: 1 },
		],
		video: 'https://www.youtube.com/embed/4Z9WVZddH9w',
	},
	technology: {
		title: 'Discover Technology',
		intro: 'See how computing and electronics power modern life.',
		facts: ['The first computer bug was a moth.', '500+ hours of video are uploaded to YouTube every minute.'],
		concepts: [
			// Programming Languages - C++
			'C++ - Chapter 1: Introduction to C++ Programming',
			'C++ - Chapter 2: Variables, Data Types, and Operators',
			'C++ - Chapter 3: Control Structures (if, loops)',
			'C++ - Chapter 4: Functions and Function Overloading',
			'C++ - Chapter 5: Arrays and Pointers',
			'C++ - Chapter 6: Object-Oriented Programming (OOP)',
			'C++ - Chapter 7: Classes and Objects',
			'C++ - Chapter 8: Inheritance and Polymorphism',
			'C++ - Chapter 9: File Handling',
			'C++ - Chapter 10: STL (Standard Template Library)',
			// Programming Languages - Python
			'Python - Chapter 1: Introduction to Python',
			'Python - Chapter 2: Variables and Data Types',
			'Python - Chapter 3: Control Flow and Loops',
			'Python - Chapter 4: Functions and Modules',
			'Python - Chapter 5: Data Structures (Lists, Tuples, Dictionaries)',
			'Python - Chapter 6: Object-Oriented Programming in Python',
			'Python - Chapter 7: File Handling and Exception Handling',
			'Python - Chapter 8: Libraries and Packages (NumPy, Pandas)',
			'Python - Chapter 9: Web Development with Flask/Django',
			'Python - Chapter 10: Data Science and Machine Learning Basics',
			// Programming Languages - Java
			'Java - Chapter 1: Introduction to Java Programming',
			'Java - Chapter 2: Java Basics and Syntax',
			'Java - Chapter 3: Control Statements and Loops',
			'Java - Chapter 4: Methods and Method Overloading',
			'Java - Chapter 5: Arrays and Collections',
			'Java - Chapter 6: Object-Oriented Programming Concepts',
			'Java - Chapter 7: Inheritance, Polymorphism, and Interfaces',
			'Java - Chapter 8: Exception Handling',
			'Java - Chapter 9: File I/O and Streams',
			'Java - Chapter 10: GUI Programming with Swing/JavaFX',
		],
		quiz: [
			{ q: 'AI stands for…', options: ['Artificial Invention', 'Artificial Intelligence', 'Automated Interface'], a: 1 },
			{ q: 'Logic gates compute…', options: ['Arithmetic only', 'Boolean logic', 'Graphics'], a: 1 },
		],
		video: 'https://www.youtube.com/embed/Ul5cLhJwz2o',
	},
	engineering: {
		title: 'Engineering Insights',
		intro: 'Design structures, systems, and devices that solve real problems.',
		facts: ['Eiffel Tower can grow ~6 inches in summer heat.', 'Bridges are designed to flex.'],
		concepts: [
			// Civil Engineering
			'Civil Engineering - Chapter 1: Introduction to Civil Engineering',
			'Civil Engineering - Chapter 2: Structural Analysis and Design',
			'Civil Engineering - Chapter 3: Building Materials and Construction',
			'Civil Engineering - Chapter 4: Surveying and Geomatics',
			'Civil Engineering - Chapter 5: Transportation Engineering',
			'Civil Engineering - Chapter 6: Water Resources and Hydraulics',
			'Civil Engineering - Chapter 7: Environmental Engineering',
			'Civil Engineering - Chapter 8: Geotechnical Engineering',
			// Mechanical Engineering
			'Mechanical Engineering - Chapter 1: Introduction to Mechanical Engineering',
			'Mechanical Engineering - Chapter 2: Thermodynamics and Heat Transfer',
			'Mechanical Engineering - Chapter 3: Mechanics of Materials',
			'Mechanical Engineering - Chapter 4: Machine Design',
			'Mechanical Engineering - Chapter 5: Manufacturing Processes',
			'Mechanical Engineering - Chapter 6: Fluid Mechanics',
			'Mechanical Engineering - Chapter 7: Control Systems',
			'Mechanical Engineering - Chapter 8: Robotics and Automation',
			// Computer Science Engineering
			'Computer Science Engineering - Chapter 1: Introduction to Computer Science',
			'Computer Science Engineering - Chapter 2: Data Structures and Algorithms',
			'Computer Science Engineering - Chapter 3: Database Management Systems',
			'Computer Science Engineering - Chapter 4: Computer Networks',
			'Computer Science Engineering - Chapter 5: Operating Systems',
			'Computer Science Engineering - Chapter 6: Software Engineering',
			'Computer Science Engineering - Chapter 7: Artificial Intelligence and Machine Learning',
			'Computer Science Engineering - Chapter 8: Cybersecurity and Information Security',
		],
		quiz: [
			{ q: 'Which force pulls downward?', options: ['Tension', 'Compression', 'Gravity'], a: 2 },
			{ q: 'Pulleys help by…', options: ['Increasing friction', 'Changing force direction', 'Creating energy'], a: 1 },
		],
		video: 'https://www.youtube.com/embed/YoXW-lF3C9w',
	},
	mathematics: {
		title: 'Marvels of Mathematics',
		intro: 'Explore patterns, logic, and the language of science.',
		facts: ["The word 'zero' comes from Arabic 'sifr'.", 'There are infinitely many primes.'],
		concepts: [
			'Chapter 1: Number Systems and Basic Arithmetic',
			'Chapter 2: Algebra - Linear Equations and Inequalities',
			'Chapter 3: Algebra - Quadratic Equations',
			'Chapter 4: Algebra - Polynomials and Factoring',
			'Chapter 5: Geometry - Basic Shapes and Properties',
			'Chapter 6: Geometry - Triangles and Congruence',
			'Chapter 7: Geometry - Circles and Their Properties',
			'Chapter 8: Trigonometry - Ratios and Identities',
			'Chapter 9: Trigonometry - Trigonometric Functions',
			'Chapter 10: Calculus - Limits and Continuity',
			'Chapter 11: Calculus - Differentiation',
			'Chapter 12: Calculus - Integration',
			'Chapter 13: Statistics - Data Collection and Representation',
			'Chapter 14: Statistics - Measures of Central Tendency',
			'Chapter 15: Probability - Basic Concepts',
			'Chapter 16: Probability - Conditional Probability and Bayes\' Theorem',
			'Chapter 17: Sequences and Series',
			'Chapter 18: Matrices and Determinants',
			'Chapter 19: Coordinate Geometry',
			'Chapter 20: Mathematical Logic and Set Theory',
		],
		quiz: [
			{ q: 'Next in 1,1,2,3,5,?', options: ['8', '9', '10'], a: 0 },
			{ q: 'Probability 0.5 equals…', options: ['Certain', 'Impossible', '50-50'], a: 2 },
		],
		video: 'https://www.youtube.com/embed/ahXIMUkSXX0',
	},
}

export default function LearningSection({ subject }: { subject: 'science' | 'technology' | 'engineering' | 'mathematics' }) {
	const { user } = useAuth()
	const role = user?.role || 'student'
	const isTeacher = role === 'teacher'
	
	const [showQuizModal, setShowQuizModal] = useState(false)
	const [showVideoModal, setShowVideoModal] = useState(false)
	const [showConceptModal, setShowConceptModal] = useState(false)
	const [customQuizzes, setCustomQuizzes] = useState<{ q: string, options: string[], a: number }[]>([])
	const [customVideos, setCustomVideos] = useState<Array<{ url: string, title: string, description: string }>>([])
	const [customConcepts, setCustomConcepts] = useState<string[]>([])
	
	const baseData = useMemo(() => defaultContent[subject], [subject])
	const data = useMemo(() => ({
		...baseData,
		concepts: customConcepts.length > 0 ? [...baseData.concepts, ...customConcepts] : baseData.concepts,
		quiz: customQuizzes.length > 0 ? customQuizzes : baseData.quiz,
		video: customVideos.length > 0 ? customVideos[0].url : baseData.video,
	}), [baseData, customQuizzes, customVideos, customConcepts])
	
	const [tab, setTab] = useState<'facts' | 'concepts' | 'quiz' | 'interactive'>('facts')
	const [score, setScore] = useState(0)

	const handleSaveQuiz = (quiz: { q: string, options: string[], a: number }[]) => {
		setCustomQuizzes(quiz)
		alert('Quiz saved successfully!')
	}

	const handleSaveVideo = (url: string, title: string, description: string) => {
		setCustomVideos([...customVideos, { url, title, description }])
		alert('Video uploaded successfully!')
	}

	const handleSaveConcepts = (concepts: string[]) => {
		setCustomConcepts([...customConcepts, ...concepts])
		alert('Key concepts added successfully!')
	}

	return (
		<div className="space-y-6">
			<div className="space-y-1">
				<h1 className="text-2xl md:text-3xl font-bold">{data.title}</h1>
				<p className="text-gray-700">{data.intro}</p>
			</div>
			
			{isTeacher && (
				<div className="flex flex-wrap gap-3 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
					<button
						onClick={() => setShowConceptModal(true)}
						className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-md hover:opacity-90 shadow-md"
					>
						<span>📚</span>
						<span>Add Key Concepts</span>
					</button>
					<button
						onClick={() => setShowQuizModal(true)}
						className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:opacity-90 shadow-md"
					>
						<span>➕</span>
						<span>Add Quiz</span>
					</button>
					<button
						onClick={() => setShowVideoModal(true)}
						className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-md hover:opacity-90 shadow-md"
					>
						<span>📹</span>
						<span>Upload Video</span>
					</button>
					{customConcepts.length > 0 && (
						<div className="ml-auto flex items-center gap-2 text-sm text-gray-600">
							<span className="px-2 py-1 bg-green-100 text-green-700 rounded">✓ {customConcepts.length} Concept{customConcepts.length > 1 ? 's' : ''} Added</span>
						</div>
					)}
					{customQuizzes.length > 0 && (
						<div className="flex items-center gap-2 text-sm text-gray-600">
							<span className="px-2 py-1 bg-green-100 text-green-700 rounded">✓ {customQuizzes.length} Quiz{customQuizzes.length > 1 ? 'zes' : ''} Added</span>
						</div>
					)}
					{customVideos.length > 0 && (
						<div className="flex items-center gap-2 text-sm text-gray-600">
							<span className="px-2 py-1 bg-green-100 text-green-700 rounded">✓ {customVideos.length} Video{customVideos.length > 1 ? 's' : ''} Uploaded</span>
						</div>
					)}
				</div>
			)}
			
			<div className="flex flex-wrap gap-2">
				{(['facts','concepts','quiz','interactive'] as const).map(k => (
					<button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-md border ${tab===k ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'} transition`}>
						{k === 'facts' ? '🌍 Amazing Facts' : k === 'concepts' ? '📚 Key Concepts' : k === 'quiz' ? '🧠 Mini Quiz' : '🎥 Interactive Demos'}
					</button>
				))}
			</div>
			<div className="rounded-lg border bg-white p-4 shadow-sm">
				{tab === 'facts' && (
					<ul className="list-disc pl-6 space-y-2 text-gray-800">
						{data.facts.map((f, i) => <li key={i}>{f}</li>)}
					</ul>
				)}
				{tab === 'concepts' && (
					<div className="space-y-4">
						<ul className="list-disc pl-6 space-y-2 text-gray-800">
							{data.concepts.map((c, i) => (
								<li key={i} className="flex items-start gap-2">
									<span>{c}</span>
									{customConcepts.includes(c) && (
										<span className="px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded">New</span>
									)}
								</li>
							))}
						</ul>
						{customConcepts.length > 0 && (
							<div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md">
								<p className="text-sm text-blue-800">
									<strong>Note:</strong> {customConcepts.length} new concept{customConcepts.length > 1 ? 's' : ''} added by teacher.
								</p>
							</div>
						)}
					</div>
				)}
				{tab === 'quiz' && (
					<div className="space-y-3">
						<div className="text-sm text-gray-600">Score: {score}</div>
						{data.quiz.map((q, qi) => (
							<div key={qi} className="space-y-2">
								<div className="font-medium">{q.q}</div>
								<div className="flex flex-wrap gap-2">
									{q.options.map((opt, oi) => (
										<button key={oi} onClick={() => setScore(s => s + (oi === q.a ? 1 : 0))} className="px-3 py-1.5 rounded-md bg-blue-600 text-white hover:bg-blue-700">
											{opt}
										</button>
									))}
								</div>
							</div>
						))}
					</div>
				)}
				{tab === 'interactive' && (
					<div className="space-y-4">
						{data.video && (
							<div className="aspect-video w-full">
								<iframe className="h-full w-full rounded-lg" src={data.video} title="interactive" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
							</div>
						)}
						{customVideos.length > 0 && (
							<div className="space-y-3">
								<h3 className="font-semibold text-lg">Uploaded Videos</h3>
								{customVideos.map((video, idx) => (
									<div key={idx} className="border rounded-lg p-4">
										<h4 className="font-medium mb-2">{video.title}</h4>
										{video.description && <p className="text-sm text-gray-600 mb-3">{video.description}</p>}
										<div className="aspect-video w-full">
											<iframe className="h-full w-full rounded-lg" src={video.url} title={video.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
										</div>
									</div>
								))}
							</div>
						)}
					</div>
				)}
			</div>
			
			<AddKeyConceptModal
				isOpen={showConceptModal}
				onClose={() => setShowConceptModal(false)}
				subject={subject}
				onSave={handleSaveConcepts}
			/>
			<AddQuizModal
				isOpen={showQuizModal}
				onClose={() => setShowQuizModal(false)}
				subject={subject}
				onSave={handleSaveQuiz}
			/>
			<UploadVideoModal
				isOpen={showVideoModal}
				onClose={() => setShowVideoModal(false)}
				subject={subject}
				onSave={handleSaveVideo}
			/>
		</div>
	)
}


