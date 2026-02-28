import React from 'react'
import { useAuth } from '../../context/AuthProvider'
import StudentProgressReport from './StudentProgressReport'

export default function SampleChart() {
	const { user } = useAuth()
	const role = user?.role || 'student'
	const isTeacher = role === 'teacher'

	if (!isTeacher) {
		return (
			<div className="flex items-center justify-center min-h-[60vh]">
				<div className="text-center p-8 bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-xl border-2 border-red-200 max-w-2xl mx-4">
					<div className="mb-6">
						<div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-orange-500 mb-4 shadow-lg">
							<svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
							</svg>
						</div>
						<h2 className="text-3xl font-bold text-gray-800 mb-3">Access Restricted</h2>
						<p className="text-xl text-gray-600 mb-2">This page can only be accessed by <span className="font-bold text-red-600">Teacher</span></p>
						<p className="text-gray-500">Please contact your administrator if you need access to this page.</p>
					</div>
					<div className="mt-6">
						<a 
							href="/" 
							className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
						>
							<span>←</span>
							<span>Go Back to Home</span>
						</a>
					</div>
				</div>
			</div>
		)
	}

	return <StudentProgressReport />
}


