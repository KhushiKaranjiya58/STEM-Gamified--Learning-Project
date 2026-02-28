import { useState } from 'react'

interface AddKeyConceptModalProps {
	isOpen: boolean
	onClose: () => void
	subject: string
	onSave: (concepts: string[]) => void
}

export default function AddKeyConceptModal({ isOpen, onClose, subject, onSave }: AddKeyConceptModalProps) {
	const [concepts, setConcepts] = useState<string[]>([''])

	if (!isOpen) return null

	const addConcept = () => {
		setConcepts([...concepts, ''])
	}

	const updateConcept = (index: number, value: string) => {
		const updated = [...concepts]
		updated[index] = value
		setConcepts(updated)
	}

	const removeConcept = (index: number) => {
		setConcepts(concepts.filter((_, i) => i !== index))
	}

	const handleSave = () => {
		const validConcepts = concepts.filter(c => c.trim() !== '')
		if (validConcepts.length > 0) {
			onSave(validConcepts)
			setConcepts([''])
			onClose()
		} else {
			alert('Please add at least one key concept')
		}
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold">Add Key Concepts for {subject.charAt(0).toUpperCase() + subject.slice(1)}</h2>
					<button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
				</div>
				<div className="space-y-4">
					<p className="text-sm text-gray-600 mb-4">
						Add important concepts that students should learn in this subject. Each concept will be displayed as a bullet point.
					</p>
					{concepts.map((concept, index) => (
						<div key={index} className="flex gap-2 items-start">
							<div className="flex-1">
								<input
									type="text"
									placeholder={`Key Concept ${index + 1} (e.g., "Newton's Laws of Motion")`}
									value={concept}
									onChange={(e) => updateConcept(index, e.target.value)}
									className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
								/>
							</div>
							{concepts.length > 1 && (
								<button
									onClick={() => removeConcept(index)}
									className="px-3 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md"
								>
									Remove
								</button>
							)}
						</div>
					))}
					<button
						onClick={addConcept}
						className="w-full py-2 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-blue-500 hover:text-blue-600"
					>
						+ Add Another Concept
					</button>
				</div>
				<div className="flex gap-3 mt-6">
					<button
						onClick={handleSave}
						className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md hover:opacity-90"
					>
						Save Concepts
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

