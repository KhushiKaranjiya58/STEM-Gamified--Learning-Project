import { Route, Routes, useParams } from 'react-router-dom'
import LearningPage from './LearningPage'
import LearningSection from './LearningSection'

export default function SubjectRoutes() {
	return (
		<Routes>
			<Route path="/" element={<LearningPage />} />
			<Route path=":subject" element={<SectionWrapper />} />
		</Routes>
	)
}

function SectionWrapper() {
	const { subject } = useParams()
	const sub = (subject || 'science') as 'science' | 'technology' | 'engineering' | 'mathematics'
	return <LearningSection subject={sub} />
}


