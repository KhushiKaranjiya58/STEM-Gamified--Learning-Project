import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthProvider'

interface TeacherInfo {
	qualification: string
	classesTaught: string[]
}

interface Student {
	id: string
	name: string
	class: string
	stream: string
	email: string
	phone: string
}

// Demo students organized by class
const demoStudentsByClass: Record<string, Student[]> = {
	'9th': [
		{ id: '1', name: 'Amit Patel', class: '9th', stream: 'Science', email: 'amit@example.com', phone: '+91 99887 66554' },
		{ id: '2', name: 'Sneha Reddy', class: '9th', stream: 'Science', email: 'sneha@example.com', phone: '+91 98765 12345' },
		{ id: '3', name: 'Rahul Mehta', class: '9th', stream: 'Commerce', email: 'rahul@example.com', phone: '+91 91234 56789' },
	],
	'10th': [
		{ id: '4', name: 'Rajesh Kumar', class: '10th', stream: 'Science', email: 'rajesh@example.com', phone: '+91 98765 43210' },
		{ id: '5', name: 'Anjali Singh', class: '10th', stream: 'Science', email: 'anjali@example.com', phone: '+91 97654 32109' },
		{ id: '6', name: 'Vikram Joshi', class: '10th', stream: 'Commerce', email: 'vikram@example.com', phone: '+91 96543 21098' },
	],
	'11th': [
		{ id: '7', name: 'Priya Sharma', class: '11th', stream: 'Commerce', email: 'priya@example.com', phone: '+91 91234 56789' },
		{ id: '8', name: 'Arjun Verma', class: '11th', stream: 'Science', email: 'arjun@example.com', phone: '+91 92345 67890' },
		{ id: '9', name: 'Kavya Nair', class: '11th', stream: 'Science', email: 'kavya@example.com', phone: '+91 93456 78901' },
	],
	'12th': [
		{ id: '10', name: 'Rohan Desai', class: '12th', stream: 'Science', email: 'rohan@example.com', phone: '+91 94567 89012' },
		{ id: '11', name: 'Meera Iyer', class: '12th', stream: 'Commerce', email: 'meera@example.com', phone: '+91 95678 90123' },
		{ id: '12', name: 'Aditya Rao', class: '12th', stream: 'Science', email: 'aditya@example.com', phone: '+91 96789 01234' },
	],
}

export default function TeacherProfile() {
	const { user } = useAuth()
	const [showStudentsModal, setShowStudentsModal] = useState(false)
	const [showEditModal, setShowEditModal] = useState(false)
	const [selectedClass, setSelectedClass] = useState<string | null>(null)
	const [editingQualification, setEditingQualification] = useState('')
	const [editingClasses, setEditingClasses] = useState('')

	// Get teacher info from localStorage or use defaults
	const getTeacherInfo = (): TeacherInfo => {
		if (!user) return { qualification: '', classesTaught: [] }
		
		try {
			const stored = localStorage.getItem(`teacher_${user.uid}`)
			if (stored) {
				return JSON.parse(stored)
			}
		} catch (e) {
			console.error('Error loading teacher info:', e)
		}
		
		// Default demo data
		return {
			qualification: 'M.Sc. in Physics, B.Ed.',
			classesTaught: ['9th', '10th', '11th', '12th'],
		}
	}

	const teacherInfo = getTeacherInfo()
	const allStudents = Object.values(demoStudentsByClass).flat()

	const getStudentsByClass = (className: string) => {
		return demoStudentsByClass[className] || []
	}

	return (
		<div className="space-y-6">
			{/* Teacher Profile Card */}
			<div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
				<div className="flex items-start justify-between mb-4">
					<div>
						<h2 className="text-2xl font-bold mb-2">Teacher Profile</h2>
						<p className="text-blue-100">Your professional information</p>
					</div>
					<button
						onClick={() => {
							setEditingQualification(teacherInfo.qualification || '')
							setEditingClasses(teacherInfo.classesTaught.join(', ') || '')
							setShowEditModal(true)
						}}
						className="px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-md text-sm transition"
					>
						✏️ Edit Profile
					</button>
				</div>
				<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
					<div className="bg-white/10 rounded-lg p-4 backdrop-blur">
						<div className="text-sm opacity-90 mb-1">Highest Qualification</div>
						<div className="text-lg font-semibold">{teacherInfo.qualification || 'Not specified'}</div>
					</div>
					<div className="bg-white/10 rounded-lg p-4 backdrop-blur">
						<div className="text-sm opacity-90 mb-1">Total Students</div>
						<div className="text-lg font-semibold">{allStudents.length} Students</div>
					</div>
				</div>
			</div>

			{/* Summary Stats */}
			{teacherInfo.classesTaught.length > 0 && (
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
					<div className="bg-white rounded-xl shadow-lg p-6">
						<div className="text-sm text-gray-600 mb-1">Total Classes</div>
						<div className="text-3xl font-bold text-blue-600">{teacherInfo.classesTaught.length}</div>
					</div>
					<div className="bg-white rounded-xl shadow-lg p-6">
						<div className="text-sm text-gray-600 mb-1">Total Students</div>
						<div className="text-3xl font-bold text-green-600">
							{teacherInfo.classesTaught.reduce((sum, className) => sum + getStudentsByClass(className).length, 0)}
						</div>
					</div>
					<div className="bg-white rounded-xl shadow-lg p-6">
						<button
							onClick={() => {
								setSelectedClass(null)
								setShowStudentsModal(true)
							}}
							className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-md hover:opacity-90 font-semibold"
						>
							View All Students
						</button>
					</div>
				</div>
			)}

			{/* Classes Taught */}
			<div className="bg-white rounded-xl shadow-lg p-6">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text-xl font-semibold">Classes I Teach</h3>
					<button
						onClick={() => {
							setEditingQualification(teacherInfo.qualification || '')
							setEditingClasses(teacherInfo.classesTaught.join(', ') || '')
							setShowEditModal(true)
						}}
						className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
					>
						✏️ Edit Classes
					</button>
				</div>
				{teacherInfo.classesTaught.length > 0 ? (
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
						{teacherInfo.classesTaught.map((className) => {
							const students = getStudentsByClass(className)
							return (
								<div key={className} className="border rounded-lg p-4 hover:shadow-md transition">
									<div className="text-2xl font-bold text-blue-600 mb-1">{className}</div>
									<div className="text-sm text-gray-600 mb-3">{students.length} Students</div>
									<button
										onClick={() => {
											setSelectedClass(className)
											setShowStudentsModal(true)
										}}
										className="w-full px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm transition"
									>
										View Students
									</button>
								</div>
							)
						})}
					</div>
				) : (
					<div className="text-center py-8 text-gray-500">
						<p>No classes assigned yet. Click "Edit Classes" to add classes you teach.</p>
					</div>
				)}
			</div>

			{/* Students Modal */}
			{showStudentsModal && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowStudentsModal(false)}>
					<div className="bg-white rounded-xl p-6 max-w-5xl w-full mx-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
						<div className="flex justify-between items-center mb-4">
							<h2 className="text-2xl font-bold">
								{selectedClass ? `Students in ${selectedClass}` : 'All Students'}
							</h2>
							<button onClick={() => setShowStudentsModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
						</div>
						{selectedClass ? (
							<div className="overflow-x-auto">
								<table className="w-full text-sm">
									<thead>
										<tr className="border-b bg-gray-50">
											<th className="text-left p-3">Name</th>
											<th className="text-left p-3">Stream</th>
											<th className="text-left p-3">Email</th>
											<th className="text-left p-3">Phone</th>
											<th className="text-center p-3">Actions</th>
										</tr>
									</thead>
									<tbody>
										{getStudentsByClass(selectedClass).map((student) => (
											<tr key={student.id} className="border-b hover:bg-gray-50">
												<td className="p-3 font-medium">{student.name}</td>
												<td className="p-3">
													<span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">{student.stream}</span>
												</td>
												<td className="p-3 text-gray-600">{student.email}</td>
												<td className="p-3 text-gray-600">{student.phone}</td>
												<td className="p-3 text-center">
													<Link to={`/charts`} className="text-blue-600 hover:text-blue-800 text-sm">
														View Progress
													</Link>
												</td>
											</tr>
										))}
									</tbody>
								</table>
								{getStudentsByClass(selectedClass).length === 0 && (
									<div className="text-center py-8 text-gray-500">
										<p>No students found in {selectedClass}</p>
									</div>
								)}
							</div>
						) : (
							<div className="space-y-4">
								{teacherInfo.classesTaught.map((className) => {
									const students = getStudentsByClass(className)
									return (
										<div key={className} className="border rounded-lg p-4">
											<h3 className="text-lg font-semibold mb-3">{className} Class ({students.length} students)</h3>
											<div className="overflow-x-auto">
												<table className="w-full text-sm">
													<thead>
														<tr className="border-b bg-gray-50">
															<th className="text-left p-2">Name</th>
															<th className="text-left p-2">Stream</th>
															<th className="text-left p-2">Email</th>
															<th className="text-left p-2">Phone</th>
															<th className="text-center p-2">Actions</th>
														</tr>
													</thead>
													<tbody>
														{students.map((student) => (
															<tr key={student.id} className="border-b hover:bg-gray-50">
																<td className="p-2 font-medium">{student.name}</td>
																<td className="p-2">
																	<span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">{student.stream}</span>
																</td>
																<td className="p-2 text-gray-600">{student.email}</td>
																<td className="p-2 text-gray-600">{student.phone}</td>
																<td className="p-2 text-center">
																	<Link to={`/charts`} className="text-blue-600 hover:text-blue-800 text-xs">
																		View Progress
																	</Link>
																</td>
															</tr>
														))}
													</tbody>
												</table>
											</div>
										</div>
									)
								})}
							</div>
						)}
					</div>
				</div>
			)}

			{/* Edit Profile Modal */}
			{showEditModal && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={() => setShowEditModal(false)}>
					<div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4" onClick={(e) => e.stopPropagation()}>
						<div className="flex justify-between items-center mb-4">
							<h2 className="text-2xl font-bold">Edit Teacher Profile</h2>
							<button onClick={() => setShowEditModal(false)} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
						</div>
						<div className="space-y-4">
							<div>
								<label className="block text-sm font-medium mb-1">Highest Qualification *</label>
								<input
									type="text"
									value={editingQualification}
									onChange={(e) => setEditingQualification(e.target.value)}
									placeholder="e.g., M.Sc. in Physics, B.Ed."
									className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
								/>
							</div>
							<div>
								<label className="block text-sm font-medium mb-1">Classes I Teach *</label>
								<input
									type="text"
									value={editingClasses}
									onChange={(e) => setEditingClasses(e.target.value)}
									placeholder="e.g., 9th, 10th, 11th, 12th"
									className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
								/>
								<p className="text-xs text-gray-500 mt-1">Enter classes separated by commas</p>
							</div>
						</div>
						<div className="flex gap-3 mt-6">
							<button
								onClick={() => {
									if (user && editingQualification.trim() && editingClasses.trim()) {
										const classes = editingClasses.split(',').map(c => c.trim()).filter(c => c)
										const updated = { qualification: editingQualification.trim(), classesTaught: classes }
										localStorage.setItem(`teacher_${user.uid}`, JSON.stringify(updated))
										setShowEditModal(false)
										window.location.reload()
									} else {
										alert('Please fill in all fields')
									}
								}}
								className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md hover:opacity-90"
							>
								Save Changes
							</button>
							<button
								onClick={() => setShowEditModal(false)}
								className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
							>
								Cancel
							</button>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

