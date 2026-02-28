import { useState } from 'react'

interface QuizQuestion {
	q: string
	options: string[]
	a: number
}

interface AddQuizModalProps {
	isOpen: boolean
	onClose: () => void
	subject: string
	onSave: (quiz: QuizQuestion[]) => void
}

export default function AddQuizModal({ isOpen, onClose, subject, onSave }: AddQuizModalProps) {
	const [questions, setQuestions] = useState<QuizQuestion[]>([
		{ q: '', options: ['', '', ''], a: 0 }
	])

	if (!isOpen) return null

	const addQuestion = () => {
		setQuestions([...questions, { q: '', options: ['', '', ''], a: 0 }])
	}

	const updateQuestion = (index: number, field: keyof QuizQuestion, value: any) => {
		const updated = [...questions]
		if (field === 'options') {
			updated[index].options = value
		} else {
			(updated[index] as any)[field] = value
		}
		setQuestions(updated)
	}

	const updateOption = (qIndex: number, oIndex: number, value: string) => {
		const updated = [...questions]
		updated[qIndex].options[oIndex] = value
		setQuestions(updated)
	}

	const removeQuestion = (index: number) => {
		setQuestions(questions.filter((_, i) => i !== index))
	}

	const handleSave = () => {
		if (questions.every(q => q.q && q.options.every(o => o))) {
			onSave(questions)
			setQuestions([{ q: '', options: ['', '', ''], a: 0 }])
			onClose()
		} else {
			alert('Please fill in all questions and options')
		}
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold">Add Quiz for {subject.charAt(0).toUpperCase() + subject.slice(1)}</h2>
					<button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
				</div>
				<div className="space-y-6">
					{questions.map((question, qIndex) => (
						<div key={qIndex} className="border rounded-lg p-4 space-y-3">
							<div className="flex justify-between items-center">
								<h3 className="font-semibold">Question {qIndex + 1}</h3>
								{questions.length > 1 && (
									<button onClick={() => removeQuestion(qIndex)} className="text-red-600 hover:text-red-800 text-sm">
										Remove
									</button>
								)}
							</div>
							<input
								type="text"
								placeholder="Enter question"
								value={question.q}
								onChange={(e) => updateQuestion(qIndex, 'q', e.target.value)}
								className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
							/>
							<div className="space-y-2">
								<label className="block text-sm font-medium">Options (select correct answer)</label>
								{question.options.map((option, oIndex) => (
									<div key={oIndex} className="flex items-center gap-2">
										<input
											type="radio"
											name={`correct-${qIndex}`}
											checked={question.a === oIndex}
											onChange={() => updateQuestion(qIndex, 'a', oIndex)}
											className="w-4 h-4"
										/>
										<input
											type="text"
											placeholder={`Option ${oIndex + 1}`}
											value={option}
											onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
											className="flex-1 rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
										/>
									</div>
								))}
							</div>
						</div>
					))}
					<button
						onClick={addQuestion}
						className="w-full py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-600"
					>
						+ Add Another Question
					</button>
				</div>
				<div className="flex gap-3 mt-6">
					<button
						onClick={handleSave}
						className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md hover:opacity-90"
					>
						Save Quiz
					</button>
					<button
						onClick={onClose}
						className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
					>
						Cancel
					</button>
				</div>
			</div>
		</div>
	)
}

