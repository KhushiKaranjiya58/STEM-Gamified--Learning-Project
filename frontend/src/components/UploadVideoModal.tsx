import { useState } from 'react'

interface UploadVideoModalProps {
	isOpen: boolean
	onClose: () => void
	subject: string
	onSave: (videoUrl: string, title: string, description: string) => void
}

export default function UploadVideoModal({ isOpen, onClose, subject, onSave }: UploadVideoModalProps) {
	const [videoUrl, setVideoUrl] = useState('')
	const [title, setTitle] = useState('')
	const [description, setDescription] = useState('')
	const [uploading, setUploading] = useState(false)

	if (!isOpen) return null

	const handleSave = async () => {
		if (!videoUrl || !title) {
			alert('Please provide video URL and title')
			return
		}

		setUploading(true)
		try {
			// In a real app, you would upload the file to Firebase Storage
			// For now, we'll just save the URL
			await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate upload
			onSave(videoUrl, title, description)
			setVideoUrl('')
			setTitle('')
			setDescription('')
			onClose()
		} catch (error) {
			alert('Failed to upload video. Please try again.')
		} finally {
			setUploading(false)
		}
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
			<div className="bg-white rounded-xl p-6 max-w-2xl w-full mx-4">
				<div className="flex justify-between items-center mb-4">
					<h2 className="text-2xl font-bold">Upload Video for {subject.charAt(0).toUpperCase() + subject.slice(1)}</h2>
					<button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
				</div>
				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium mb-1">Video Title *</label>
						<input
							type="text"
							placeholder="Enter video title"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
						/>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Video URL *</label>
						<input
							type="url"
							placeholder="https://www.youtube.com/embed/..."
							value={videoUrl}
							onChange={(e) => setVideoUrl(e.target.value)}
							className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
						/>
						<p className="text-xs text-gray-500 mt-1">Paste YouTube embed URL or direct video link</p>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Description</label>
						<textarea
							placeholder="Enter video description (optional)"
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							rows={3}
							className="w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
						/>
					</div>
					<div className="bg-blue-50 border border-blue-200 rounded-md p-3">
						<p className="text-sm text-blue-800">
							<strong>Note:</strong> For YouTube videos, use the embed URL format: 
							<code className="bg-white px-1 rounded">https://www.youtube.com/embed/VIDEO_ID</code>
						</p>
					</div>
				</div>
				<div className="flex gap-3 mt-6">
					<button
						onClick={handleSave}
						disabled={uploading}
						className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-md hover:opacity-90 disabled:opacity-50"
					>
						{uploading ? 'Uploading...' : 'Upload Video'}
					</button>
					<button
						onClick={onClose}
						disabled={uploading}
						className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50"
					>
						Cancel
					</button>
				</div>
			</div>
		</div>
	)
}

