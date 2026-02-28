import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthProvider'

interface StudentInfo {
	parentsName: string
	phone: string
	class: string
}

interface TeacherSubject {
	teacherName: string
	teacherEmail: string
	subjects: string[]
}

// Demo teacher-subject-class assignments
const teacherAssignments: Record<string, Record<string, TeacherSubject[]>> = {
	'9th': {
		'Science': [
			{ teacherName: 'Dr. Sarah Johnson', teacherEmail: 'sarah.johnson@school.com', subjects: ['Science', 'Physics'] },
			{ teacherName: 'Prof. Michael Chen', teacherEmail: 'michael.chen@school.com', subjects: ['Science', 'Chemistry'] },
		],
		'Commerce': [
			{ teacherName: 'Ms. Emily Davis', teacherEmail: 'emily.davis@school.com', subjects: ['Mathematics', 'Statistics'] },
			{ teacherName: 'Dr. Robert Wilson', teacherEmail: 'robert.wilson@school.com', subjects: ['Technology', 'Business Studies'] },
		],
	},
	'10th': {
		'Science': [
			{ teacherName: 'Dr. Sarah Johnson', teacherEmail: 'sarah.johnson@school.com', subjects: ['Science', 'Physics'] },
			{ teacherName: 'Prof. Michael Chen', teacherEmail: 'michael.chen@school.com', subjects: ['Science', 'Chemistry'] },
			{ teacherName: 'Dr. Lisa Anderson', teacherEmail: 'lisa.anderson@school.com', subjects: ['Mathematics', 'Algebra'] },
		],
		'Commerce': [
			{ teacherName: 'Ms. Emily Davis', teacherEmail: 'emily.davis@school.com', subjects: ['Mathematics', 'Statistics'] },
			{ teacherName: 'Dr. Robert Wilson', teacherEmail: 'robert.wilson@school.com', subjects: ['Technology', 'Business Studies'] },
		],
	},
	'11th': {
		'Science': [
			{ teacherName: 'Dr. Sarah Johnson', teacherEmail: 'sarah.johnson@school.com', subjects: ['Science', 'Physics', 'Engineering'] },
			{ teacherName: 'Prof. Michael Chen', teacherEmail: 'michael.chen@school.com', subjects: ['Science', 'Chemistry'] },
			{ teacherName: 'Dr. Lisa Anderson', teacherEmail: 'lisa.anderson@school.com', subjects: ['Mathematics', 'Advanced Math'] },
		],
		'Commerce': [
			{ teacherName: 'Ms. Emily Davis', teacherEmail: 'emily.davis@school.com', subjects: ['Mathematics', 'Statistics', 'Economics'] },
			{ teacherName: 'Dr. Robert Wilson', teacherEmail: 'robert.wilson@school.com', subjects: ['Technology', 'Business Studies'] },
		],
	},
	'12th': {
		'Science': [
			{ teacherName: 'Dr. Sarah Johnson', teacherEmail: 'sarah.johnson@school.com', subjects: ['Science', 'Physics', 'Engineering'] },
			{ teacherName: 'Prof. Michael Chen', teacherEmail: 'michael.chen@school.com', subjects: ['Science', 'Chemistry'] },
			{ teacherName: 'Dr. Lisa Anderson', teacherEmail: 'lisa.anderson@school.com', subjects: ['Mathematics', 'Advanced Math'] },
		],
		'Commerce': [
			{ teacherName: 'Ms. Emily Davis', teacherEmail: 'emily.davis@school.com', subjects: ['Mathematics', 'Statistics', 'Economics'] },
			{ teacherName: 'Dr. Robert Wilson', teacherEmail: 'robert.wilson@school.com', subjects: ['Technology', 'Business Studies'] },
		],
	},
}

export default function StudentProfile() {
	const { user } = useAuth()
	const [studentInfo, setStudentInfo] = useState<StudentInfo | null>(null)
	const [selectedStream, setSelectedStream] = useState<string>('')
	const [showEditModal, setShowEditModal] = useState(false)
	const [editingInfo, setEditingInfo] = useState<StudentInfo>({ parentsName: '', phone: '', class: '' })

	useEffect(() => {
		if (user) {
			loadStudentInfo()
		}
	}, [user])

	const loadStudentInfo = () => {
		if (!user) return
		try {
			const stored = localStorage.getItem(`student_${user.uid}`)
			if (stored) {
				const info = JSON.parse(stored)
				setStudentInfo(info)
				setSelectedStream('Science') // Default stream
			}
		} catch (e) {
			console.error('Error loading student info:', e)
		}
	}

	const getTeachersForClass = (className: string, stream: string): TeacherSubject[] => {
		return teacherAssignments[className]?.[stream] || []
	}

	const teachers = studentInfo && selectedStream
		? getTeachersForClass(studentInfo.class, selectedStream)
		: []

	if (!studentInfo) {
		return (
			<div className="bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 rounded-2xl shadow-xl p-8 border border-purple-100">
				<div className="text-center py-8">
					<div className="mb-6">
						<div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 mb-4 shadow-lg">
							<svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
							</svg>
						</div>
						<h3 className="text-2xl font-bold text-gray-800 mb-2">Complete Your Profile</h3>
						<p className="text-gray-600 text-lg">Add your information to get started and see your teachers!</p>
					</div>
					<button
						type="button"
						onClick={(e) => {
							e.preventDefault()
							e.stopPropagation()
							console.log('Button clicked!')
							setEditingInfo({ parentsName: '', phone: '', class: '' })
							setShowEditModal(true)
						}}
						className="relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:from-purple-700 hover:via-pink-700 hover:to-blue-700 z-10 cursor-pointer pointer-events-auto"
						style={{ pointerEvents: 'auto', cursor: 'pointer' }}
					>
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
						</svg>
						<span>Add Profile Information</span>
					</button>
				</div>
			</div>
		)
	}

	return (
		<div className="space-y-6">
			{/* Student Information Card */}
			<div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white relative overflow-hidden">
				<div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
				<div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24 blur-3xl"></div>
				<div className="relative z-10">
					<div className="flex items-start justify-between mb-6">
						<div>
							<h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
								<span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur">
									👤
								</span>
								My Profile
							</h2>
							<p className="text-indigo-100 text-lg">Your personal information</p>
						</div>
						<button
							onClick={(e) => {
								e.preventDefault()
								e.stopPropagation()
								setEditingInfo({ ...studentInfo })
								setShowEditModal(true)
							}}
							className="px-5 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur rounded-xl text-sm font-semibold transition-all duration-200 hover:scale-105 shadow-lg border border-white/30"
						>
							✏️ Edit Profile
						</button>
					</div>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
						<div className="bg-white/15 backdrop-blur rounded-xl p-5 border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-200">
							<div className="text-sm opacity-90 mb-2 flex items-center gap-2">
								<span className="text-xl">👤</span>
								<span>Full Name</span>
							</div>
							<div className="text-xl font-bold">{user?.name || 'N/A'}</div>
						</div>
						<div className="bg-white/15 backdrop-blur rounded-xl p-5 border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-200">
							<div className="text-sm opacity-90 mb-2 flex items-center gap-2">
								<span className="text-xl">👨‍👩‍👧</span>
								<span>Parents/Guardian</span>
							</div>
							<div className="text-xl font-bold">{studentInfo.parentsName || 'Not specified'}</div>
						</div>
						<div className="bg-white/15 backdrop-blur rounded-xl p-5 border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-200">
							<div className="text-sm opacity-90 mb-2 flex items-center gap-2">
								<span className="text-xl">📱</span>
								<span>Phone Number</span>
							</div>
							<div className="text-xl font-bold">{studentInfo.phone || 'Not specified'}</div>
						</div>
						<div className="bg-white/15 backdrop-blur rounded-xl p-5 border border-white/20 shadow-lg hover:bg-white/20 transition-all duration-200">
							<div className="text-sm opacity-90 mb-2 flex items-center gap-2">
								<span className="text-xl">🎓</span>
								<span>Class</span>
							</div>
							<div className="text-xl font-bold">{studentInfo.class || 'Not specified'}</div>
						</div>
					</div>
				</div>
			</div>

			{/* Stream Selection */}
			<div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-xl p-6 border border-blue-100">
				<h3 className="text-2xl font-bold mb-5 text-gray-800 flex items-center gap-2">
					<span className="text-3xl">📚</span>
					Select Your Stream
				</h3>
				<div className="flex gap-4">
					<button
						onClick={(e) => {
							e.preventDefault()
							e.stopPropagation()
							setSelectedStream('Science')
						}}
						className={`flex-1 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105 ${
							selectedStream === 'Science'
								? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-xl scale-105'
								: 'bg-white text-gray-700 hover:bg-blue-50 shadow-md border-2 border-blue-200'
						}`}
					>
						<span className="text-2xl mr-2">🔬</span>
						Science
					</button>
					<button
						onClick={(e) => {
							e.preventDefault()
							e.stopPropagation()
							setSelectedStream('Commerce')
						}}
						className={`flex-1 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105 ${
							selectedStream === 'Commerce'
								? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-xl scale-105'
								: 'bg-white text-gray-700 hover:bg-purple-50 shadow-md border-2 border-purple-200'
						}`}
					>
						<span className="text-2xl mr-2">💼</span>
						Commerce
					</button>
				</div>
			</div>

			{/* Teachers and Subjects */}
			{selectedStream && teachers.length > 0 && (
				<div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
					<h3 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-3">
						<span className="text-3xl">👨‍🏫</span>
						Your Teachers for {studentInfo.class} - {selectedStream}
					</h3>
					<div className="space-y-5">
						{teachers.map((teacher, index) => (
							<div key={index} className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-100 hover:shadow-xl transition-all duration-200 hover:scale-[1.02]">
								<div className="flex items-start justify-between mb-4">
									<div className="flex items-start gap-4">
										<div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-lg">
											{teacher.teacherName.charAt(0)}
										</div>
										<div>
											<h4 className="text-xl font-bold text-gray-900 mb-1">{teacher.teacherName}</h4>
											<p className="text-sm text-gray-600 flex items-center gap-2">
												<span>📧</span>
												{teacher.teacherEmail}
											</p>
										</div>
									</div>
									<span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm font-bold shadow-md">
										{teacher.subjects.length} Subject{teacher.subjects.length > 1 ? 's' : ''}
									</span>
								</div>
								<div className="flex flex-wrap gap-3">
									{teacher.subjects.map((subject, subIndex) => (
										<span
											key={subIndex}
											className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg text-sm font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
										>
											{subject}
										</span>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			)}

			{selectedStream && teachers.length === 0 && (
				<div className="bg-white rounded-xl shadow-lg p-6">
					<div className="text-center py-8 text-gray-500">
						<p>No teachers assigned for {studentInfo.class} - {selectedStream} yet.</p>
					</div>
				</div>
			)}

			{/* Edit Profile Modal */}
			{showEditModal && (
				<div 
					className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm" 
					onClick={() => setShowEditModal(false)}
					style={{ pointerEvents: 'auto' }}
				>
					<div 
						className="bg-gradient-to-br from-white to-blue-50 rounded-2xl p-8 max-w-2xl w-full mx-4 shadow-2xl border-2 border-purple-200 relative" 
						onClick={(e) => e.stopPropagation()}
						style={{ pointerEvents: 'auto' }}
					>
						<div className="flex justify-between items-center mb-6">
							<h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-3">
								<span className="text-4xl">✏️</span>
								Edit Student Profile
							</h2>
							<button 
								type="button"
								onClick={(e) => {
									e.preventDefault()
									e.stopPropagation()
									setShowEditModal(false)
								}} 
								className="text-gray-500 hover:text-red-600 text-3xl font-bold w-10 h-10 flex items-center justify-center rounded-full hover:bg-red-50 transition-all duration-200 cursor-pointer"
								style={{ pointerEvents: 'auto', cursor: 'pointer' }}
							>
								&times;
							</button>
						</div>
						<div className="space-y-5">
							<div>
								<label className="block text-sm font-bold mb-2 text-gray-700 flex items-center gap-2">
									<span>👨‍👩‍👧</span>
									Parents/Guardian Name *
								</label>
								<input
									type="text"
									value={editingInfo.parentsName}
									onChange={(e) => {
										e.stopPropagation()
										setEditingInfo({ ...editingInfo, parentsName: e.target.value })
									}}
									onClick={(e) => e.stopPropagation()}
									placeholder="e.g., Mr. & Mrs. Kumar"
									className="w-full rounded-xl border-2 border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 text-lg bg-white"
									style={{ pointerEvents: 'auto' }}
									autoFocus
								/>
							</div>
							<div>
								<label className="block text-sm font-bold mb-2 text-gray-700 flex items-center gap-2">
									<span>📱</span>
									Phone Number *
								</label>
								<input
									type="tel"
									value={editingInfo.phone}
									onChange={(e) => {
										e.stopPropagation()
										setEditingInfo({ ...editingInfo, phone: e.target.value })
									}}
									onClick={(e) => e.stopPropagation()}
									placeholder="e.g., +91 98765 43210"
									className="w-full rounded-xl border-2 border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 text-lg bg-white"
									style={{ pointerEvents: 'auto' }}
								/>
							</div>
							<div>
								<label className="block text-sm font-bold mb-2 text-gray-700 flex items-center gap-2">
									<span>🎓</span>
									Class *
								</label>
								<select
									value={editingInfo.class}
									onChange={(e) => {
										e.stopPropagation()
										setEditingInfo({ ...editingInfo, class: e.target.value })
									}}
									onClick={(e) => e.stopPropagation()}
									className="w-full rounded-xl border-2 border-purple-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all duration-200 text-lg bg-white cursor-pointer"
									style={{ pointerEvents: 'auto' }}
								>
									<option value="">Select Class</option>
									<option value="9th">9th</option>
									<option value="10th">10th</option>
									<option value="11th">11th</option>
									<option value="12th">12th</option>
								</select>
							</div>
						</div>
						<div className="flex gap-4 mt-8">
							<button
								type="button"
								onClick={(e) => {
									e.preventDefault()
									e.stopPropagation()
									if (editingInfo.parentsName.trim() && editingInfo.phone.trim() && editingInfo.class.trim()) {
										if (user) {
											localStorage.setItem(`student_${user.uid}`, JSON.stringify(editingInfo))
											setStudentInfo(editingInfo)
											setShowEditModal(false)
											setSelectedStream('') // Reset stream selection
										}
									} else {
										alert('Please fill in all fields')
									}
								}}
								className="flex-1 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-600 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 cursor-pointer"
								style={{ pointerEvents: 'auto', cursor: 'pointer' }}
							>
								💾 Save Changes
							</button>
							<button
								type="button"
								onClick={(e) => {
									e.preventDefault()
									e.stopPropagation()
									setShowEditModal(false)
								}}
								className="px-6 py-4 border-2 border-gray-300 rounded-xl hover:bg-gray-50 font-semibold text-gray-700 transition-all duration-200 cursor-pointer"
								style={{ pointerEvents: 'auto', cursor: 'pointer' }}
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

