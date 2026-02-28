import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import './i18n'
import { AuthProvider } from './context/AuthProvider'
import { ErrorBoundary } from './components/ErrorBoundary'

const container = document.getElementById('root')!
const root = createRoot(container)
root.render(
	<React.StrictMode>
		<ErrorBoundary>
			<BrowserRouter>
				<AuthProvider>
					<App />
				</AuthProvider>
			</BrowserRouter>
		</ErrorBoundary>
	</React.StrictMode>
)


