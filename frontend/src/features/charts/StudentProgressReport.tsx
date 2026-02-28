import React, { useState } from 'react'
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	BarElement,
	ArcElement,
	PointElement,
	LineElement,
	Tooltip,
	Legend,
	Title,
} from 'chart.js'
import { Bar, Doughnut, Line } from 'react-chartjs-2'

ChartJS.register(
	CategoryScale,
	LinearScale,
	BarElement,
	ArcElement,
	PointElement,
	LineElement,
	Tooltip,
	Legend,
	Title
)

interface Student {
	id: string
	name: string
	class: string
	stream: string
	phone: string
	parentsName: string
	quizzes: {
		subject: string
		quizName: string
		attempted: boolean
		correct: number
		total: number
		date: string
	}[]
	videos: {
		subject: string
		videoTitle: string
		watched: boolean
		watchTime: number // in minutes
		date: string
	}[]
}

const demoStudents: Student[] = [
	{
		id: '1',
		name: 'Rajesh Kumar',
		class: '10th',
		stream: 'Science',
		phone: '+91 98765 43210',
		parentsName: 'Mr. & Mrs. Kumar',
		quizzes: [
			{ subject: 'Science', quizName: 'Photosynthesis Basics', attempted: true, correct: 8, total: 10, date: '2024-01-15' },
			{ subject: 'Science', quizName: 'Newton\'s Laws', attempted: true, correct: 7, total: 10, date: '2024-01-18' },
			{ subject: 'Mathematics', quizName: 'Algebra Fundamentals', attempted: true, correct: 9, total: 10, date: '2024-01-20' },
			{ subject: 'Technology', quizName: 'AI Basics', attempted: true, correct: 6, total: 10, date: '2024-01-22' },
			{ subject: 'Engineering', quizName: 'Structural Design', attempted: false, correct: 0, total: 10, date: '' },
		],
		videos: [
			{ subject: 'Science', videoTitle: 'Introduction to Photosynthesis', watched: true, watchTime: 15, date: '2024-01-14' },
			{ subject: 'Science', videoTitle: 'Understanding Newton\'s Laws', watched: true, watchTime: 20, date: '2024-01-17' },
			{ subject: 'Mathematics', videoTitle: 'Algebra Made Easy', watched: true, watchTime: 25, date: '2024-01-19' },
			{ subject: 'Technology', videoTitle: 'AI and Machine Learning', watched: false, watchTime: 0, date: '' },
			{ subject: 'Engineering', videoTitle: 'Bridge Building Basics', watched: false, watchTime: 0, date: '' },
		],
	},
	{
		id: '2',
		name: 'Priya Sharma',
		class: '11th',
		stream: 'Commerce',
		phone: '+91 91234 56789',
		parentsName: 'Mr. & Mrs. Sharma',
		quizzes: [
			{ subject: 'Mathematics', quizName: 'Statistics Basics', attempted: true, correct: 10, total: 10, date: '2024-01-16' },
			{ subject: 'Technology', quizName: 'Digital Marketing', attempted: true, correct: 8, total: 10, date: '2024-01-19' },
			{ subject: 'Science', quizName: 'Chemistry Basics', attempted: true, correct: 7, total: 10, date: '2024-01-21' },
			{ subject: 'Engineering', quizName: 'Project Management', attempted: true, correct: 9, total: 10, date: '2024-01-23' },
		],
		videos: [
			{ subject: 'Mathematics', videoTitle: 'Statistics Explained', watched: true, watchTime: 30, date: '2024-01-15' },
			{ subject: 'Technology', videoTitle: 'Digital Marketing Strategies', watched: true, watchTime: 22, date: '2024-01-18' },
			{ subject: 'Science', videoTitle: 'Chemistry Fundamentals', watched: true, watchTime: 18, date: '2024-01-20' },
			{ subject: 'Engineering', videoTitle: 'Project Management Basics', watched: true, watchTime: 28, date: '2024-01-22' },
		],
	},
	{
		id: '3',
		name: 'Amit Patel',
		class: '9th',
		stream: 'Science',
		phone: '+91 99887 66554',
		parentsName: 'Mr. & Mrs. Patel',
		quizzes: [
			{ subject: 'Science', quizName: 'Cell Biology', attempted: true, correct: 5, total: 10, date: '2024-01-17' },
			{ subject: 'Mathematics', quizName: 'Geometry Basics', attempted: true, correct: 6, total: 10, date: '2024-01-19' },
			{ subject: 'Technology', quizName: 'Programming Basics', attempted: false, correct: 0, total: 10, date: '' },
			{ subject: 'Engineering', quizName: 'Simple Machines', attempted: true, correct: 4, total: 10, date: '2024-01-21' },
		],
		videos: [
			{ subject: 'Science', videoTitle: 'Cell Structure and Function', watched: true, watchTime: 12, date: '2024-01-16' },
			{ subject: 'Mathematics', videoTitle: 'Geometry Fundamentals', watched: true, watchTime: 15, date: '2024-01-18' },
			{ subject: 'Technology', videoTitle: 'Introduction to Programming', watched: false, watchTime: 0, date: '' },
			{ subject: 'Engineering', videoTitle: 'Simple Machines Explained', watched: true, watchTime: 10, date: '2024-01-20' },
		],
	},
]

export default function StudentProgressReport() {
	const [selectedStudent, setSelectedStudent] = useState<Student>(demoStudents[0])

	const getQuizPerformanceData = (student: Student) => {
		const attempted = student.quizzes.filter(q => q.attempted)
		const subjects = [...new Set(attempted.map(q => q.subject))]
		
		return {
			labels: subjects,
			datasets: [
				{
					label: 'Average Score (%)',
					data: subjects.map(subject => {
						const subjectQuizzes = attempted.filter(q => q.subject === subject)
						const avgScore = subjectQuizzes.reduce((sum, q) => sum + (q.correct / q.total * 100), 0) / subjectQuizzes.length
						return Math.round(avgScore)
					}),
					backgroundColor: [
						'rgba(59, 130, 246, 0.8)',
						'rgba(16, 185, 129, 0.8)',
						'rgba(245, 158, 11, 0.8)',
						'rgba(239, 68, 68, 0.8)',
					],
					borderColor: [
						'rgb(59, 130, 246)',
						'rgb(16, 185, 129)',
						'rgb(245, 158, 11)',
						'rgb(239, 68, 68)',
					],
					borderWidth: 2,
				},
			],
		}
	}

	const getOverallProgressData = (student: Student) => {
		const totalQuizzes = student.quizzes.length
		const attemptedQuizzes = student.quizzes.filter(q => q.attempted).length
		const totalVideos = student.videos.length
		const watchedVideos = student.videos.filter(v => v.watched).length
		
		const quizProgress = (attemptedQuizzes / totalQuizzes) * 100
		const videoProgress = (watchedVideos / totalVideos) * 100
		const overallProgress = (quizProgress + videoProgress) / 2

		return {
			labels: ['Completed', 'Pending'],
			datasets: [
				{
					label: 'Overall Progress',
					data: [Math.round(overallProgress), Math.round(100 - overallProgress)],
					backgroundColor: [
						'rgba(34, 197, 94, 0.8)',
						'rgba(229, 231, 235, 0.8)',
					],
					borderColor: [
						'rgb(34, 197, 94)',
						'rgb(209, 213, 219)',
					],
					borderWidth: 2,
				},
			],
		}
	}

	const getProgressTimelineData = (student: Student) => {
		const allActivities = [
			...student.quizzes.filter(q => q.attempted).map(q => ({ date: q.date, type: 'Quiz', score: (q.correct / q.total) * 100 })),
			...student.videos.filter(v => v.watched).map(v => ({ date: v.date, type: 'Video', score: 100 })),
		].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())

		const dates = [...new Set(allActivities.map(a => a.date))].slice(-7) // Last 7 activities
		const quizScores = dates.map(date => {
			const quiz = allActivities.find(a => a.date === date && a.type === 'Quiz')
			return quiz ? quiz.score : null
		})
		const videoScores = dates.map(date => {
			const video = allActivities.find(a => a.date === date && a.type === 'Video')
			return video ? 100 : null
		})

		return {
			labels: dates.map(d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
			datasets: [
				{
					label: 'Quiz Scores (%)',
					data: quizScores,
					borderColor: 'rgb(59, 130, 246)',
					backgroundColor: 'rgba(59, 130, 246, 0.2)',
					tension: 0.4,
					fill: true,
				},
				{
					label: 'Video Completion',
					data: videoScores,
					borderColor: 'rgb(16, 185, 129)',
					backgroundColor: 'rgba(16, 185, 129, 0.2)',
					tension: 0.4,
					fill: true,
				},
			],
		}
	}

	const getQuizDetails = (student: Student) => {
		const attempted = student.quizzes.filter(q => q.attempted)
		const totalCorrect = attempted.reduce((sum, q) => sum + q.correct, 0)
		const totalQuestions = attempted.reduce((sum, q) => sum + q.total, 0)
		return { attempted: attempted.length, total: student.quizzes.length, correct: totalCorrect, totalQuestions }
	}

	const getVideoDetails = (student: Student) => {
		const watched = student.videos.filter(v => v.watched)
		const totalWatchTime = watched.reduce((sum, v) => sum + v.watchTime, 0)
		return { watched: watched.length, total: student.videos.length, totalWatchTime }
	}

	const quizDetails = getQuizDetails(selectedStudent)
	const videoDetails = getVideoDetails(selectedStudent)

	return (
		<div className="space-y-6">
			<div className="bg-white rounded-xl shadow-lg p-6">
				<h1 className="text-3xl font-bold text-gray-900 mb-2">Student Progress Report</h1>
				<p className="text-gray-600">Comprehensive analytics and performance tracking</p>
			</div>

			{/* Student Selector */}
			<div className="bg-white rounded-xl shadow-lg p-6">
				<h2 className="text-xl font-semibold mb-4">Select Student</h2>
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					{demoStudents.map((student) => (
						<button
							key={student.id}
							onClick={() => setSelectedStudent(student)}
							className={`p-4 rounded-lg border-2 transition-all ${
								selectedStudent.id === student.id
									? 'border-blue-600 bg-blue-50 shadow-md'
									: 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
							}`}
						>
							<div className="text-left">
								<div className="font-semibold text-lg">{student.name}</div>
								<div className="text-sm text-gray-600">{student.class} - {student.stream}</div>
							</div>
						</button>
					))}
				</div>
			</div>

			{/* Student Information Card */}
			<div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
				<h2 className="text-2xl font-bold mb-4">Student Information</h2>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
					<div>
						<div className="text-sm opacity-90">Full Name</div>
						<div className="text-lg font-semibold">{selectedStudent.name}</div>
					</div>
					<div>
						<div className="text-sm opacity-90">Class & Stream</div>
						<div className="text-lg font-semibold">{selectedStudent.class} - {selectedStudent.stream}</div>
					</div>
					<div>
						<div className="text-sm opacity-90">Phone Number</div>
						<div className="text-lg font-semibold">{selectedStudent.phone}</div>
					</div>
					<div className="md:col-span-2 lg:col-span-3">
						<div className="text-sm opacity-90">Parents/Guardian Name</div>
						<div className="text-lg font-semibold">{selectedStudent.parentsName}</div>
					</div>
				</div>
			</div>

			{/* Quick Stats */}
			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				<div className="bg-white rounded-xl shadow-lg p-6">
					<div className="text-sm text-gray-600 mb-1">Quiz Completion</div>
					<div className="text-3xl font-bold text-blue-600">{quizDetails.attempted}/{quizDetails.total}</div>
					<div className="text-sm text-gray-500 mt-1">Quizzes Attempted</div>
				</div>
				<div className="bg-white rounded-xl shadow-lg p-6">
					<div className="text-sm text-gray-600 mb-1">Quiz Accuracy</div>
					<div className="text-3xl font-bold text-green-600">
						{quizDetails.totalQuestions > 0 ? Math.round((quizDetails.correct / quizDetails.totalQuestions) * 100) : 0}%
					</div>
					<div className="text-sm text-gray-500 mt-1">{quizDetails.correct}/{quizDetails.totalQuestions} Correct</div>
				</div>
				<div className="bg-white rounded-xl shadow-lg p-6">
					<div className="text-sm text-gray-600 mb-1">Video Completion</div>
					<div className="text-3xl font-bold text-purple-600">{videoDetails.watched}/{videoDetails.total}</div>
					<div className="text-sm text-gray-500 mt-1">Videos Watched</div>
				</div>
				<div className="bg-white rounded-xl shadow-lg p-6">
					<div className="text-sm text-gray-600 mb-1">Total Watch Time</div>
					<div className="text-3xl font-bold text-orange-600">{videoDetails.totalWatchTime}</div>
					<div className="text-sm text-gray-500 mt-1">Minutes</div>
				</div>
			</div>

			{/* Charts Row 1 */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Quiz Performance by Subject */}
				<div className="bg-white rounded-xl shadow-lg p-6">
					<h3 className="text-xl font-semibold mb-4">Quiz Performance by Subject</h3>
					<div className="h-80">
						<Bar
							data={getQuizPerformanceData(selectedStudent)}
							options={{
								responsive: true,
								maintainAspectRatio: false,
								plugins: {
									legend: { display: false },
									title: { display: false },
									tooltip: {
										callbacks: {
											label: (context) => `${context.parsed.y}% average score`,
										},
									},
								},
								scales: {
									y: {
										beginAtZero: true,
										max: 100,
										ticks: {
											callback: (value) => `${value}%`,
										},
									},
								},
							}}
						/>
					</div>
				</div>

				{/* Overall Progress */}
				<div className="bg-white rounded-xl shadow-lg p-6">
					<h3 className="text-xl font-semibold mb-4">Overall Progress</h3>
					<div className="h-80 flex items-center justify-center">
						<div className="w-64">
							<Doughnut
								data={getOverallProgressData(selectedStudent)}
								options={{
									responsive: true,
									maintainAspectRatio: true,
									plugins: {
										legend: { position: 'bottom' },
										tooltip: {
											callbacks: {
												label: (context) => `${context.label}: ${context.parsed}%`,
											},
										},
									},
								}}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Progress Timeline */}
			<div className="bg-white rounded-xl shadow-lg p-6">
				<h3 className="text-xl font-semibold mb-4">Progress Timeline</h3>
				<div className="h-96">
					<Line
						data={getProgressTimelineData(selectedStudent)}
						options={{
							responsive: true,
							maintainAspectRatio: false,
							plugins: {
								legend: { position: 'top' },
								tooltip: {
									callbacks: {
										label: (context) => {
											if (context.datasetIndex === 0) {
												return `Quiz Score: ${context.parsed.y}%`
											}
											return 'Video Completed'
										},
									},
								},
							},
							scales: {
								y: {
									beginAtZero: true,
									max: 100,
									ticks: {
										callback: (value) => `${value}%`,
									},
								},
							},
						}}
					/>
				</div>
			</div>

			{/* Detailed Quiz & Video Tables */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Quiz Details */}
				<div className="bg-white rounded-xl shadow-lg p-6">
					<h3 className="text-xl font-semibold mb-4">Quiz Attempts</h3>
					<div className="overflow-x-auto">
						<table className="w-full text-sm">
							<thead>
								<tr className="border-b">
									<th className="text-left p-2">Subject</th>
									<th className="text-left p-2">Quiz</th>
									<th className="text-center p-2">Status</th>
									<th className="text-center p-2">Score</th>
									<th className="text-left p-2">Date</th>
								</tr>
							</thead>
							<tbody>
								{selectedStudent.quizzes.map((quiz, idx) => (
									<tr key={idx} className="border-b hover:bg-gray-50">
										<td className="p-2 font-medium">{quiz.subject}</td>
										<td className="p-2">{quiz.quizName}</td>
										<td className="p-2 text-center">
											<span className={`px-2 py-1 rounded text-xs ${
												quiz.attempted ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
											}`}>
												{quiz.attempted ? 'Attempted' : 'Not Attempted'}
											</span>
										</td>
										<td className="p-2 text-center">
											{quiz.attempted ? (
												<span className={`font-semibold ${
													(quiz.correct / quiz.total) >= 0.7 ? 'text-green-600' :
													(quiz.correct / quiz.total) >= 0.5 ? 'text-yellow-600' : 'text-red-600'
												}`}>
													{quiz.correct}/{quiz.total}
												</span>
											) : (
												<span className="text-gray-400">-</span>
											)}
										</td>
										<td className="p-2 text-gray-600">{quiz.date || '-'}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>

				{/* Video Details */}
				<div className="bg-white rounded-xl shadow-lg p-6">
					<h3 className="text-xl font-semibold mb-4">Video Lectures</h3>
					<div className="overflow-x-auto">
						<table className="w-full text-sm">
							<thead>
								<tr className="border-b">
									<th className="text-left p-2">Subject</th>
									<th className="text-left p-2">Video</th>
									<th className="text-center p-2">Status</th>
									<th className="text-center p-2">Watch Time</th>
									<th className="text-left p-2">Date</th>
								</tr>
							</thead>
							<tbody>
								{selectedStudent.videos.map((video, idx) => (
									<tr key={idx} className="border-b hover:bg-gray-50">
										<td className="p-2 font-medium">{video.subject}</td>
										<td className="p-2">{video.videoTitle}</td>
										<td className="p-2 text-center">
											<span className={`px-2 py-1 rounded text-xs ${
												video.watched ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
											}`}>
												{video.watched ? 'Watched' : 'Not Watched'}
											</span>
										</td>
										<td className="p-2 text-center">
											{video.watched ? (
												<span className="font-semibold text-blue-600">{video.watchTime} min</span>
											) : (
												<span className="text-gray-400">-</span>
											)}
										</td>
										<td className="p-2 text-gray-600">{video.date || '-'}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</div>
		</div>
	)
}

