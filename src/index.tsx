import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
// Import the page components
import HomePage from './HomePage'
import AboutPage from './AboutPage'
// Import styles
import './styles.scss'

// Define the available pages (routes)
type PageName = 'home' | 'about'

// Define the type for the App component props
interface AppProps {
  appName: string
}

const App: React.FC<AppProps> = ({ appName }) => {
  // 1. Local State Routing: Use state to track the currently visible page
  const [currentPage, setCurrentPage] = useState<PageName>('home')

  // 2. Navigation Handler: Function to switch the page state
  const navigateTo = (page: PageName): void => {
    setCurrentPage(page)
  }

  // 3. Conditional Rendering: Determine which component to display
  const renderPage = (): React.JSX.Element => {
    switch (currentPage) {
      case 'home':
        // Pass the navigation function down to the HomePage component
        return <HomePage onNavigate={navigateTo} />
      case 'about':
        // Pass the navigation function down to the AboutPage component
        return <AboutPage onNavigate={navigateTo} />
      default:
        // Fallback page
        return <div>404 Page Not Found</div>
    }
  }

  return (
    <div className='container'>
      <header className='nav-bar'>
        <h1>{appName}</h1>
        <nav>
          <button
            className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
            onClick={() => { navigateTo('home') }}
          >
            Home
          </button>
          <button
            className={currentPage === 'about' ? 'nav-link active' : 'nav-link'}
            onClick={() => { navigateTo('about') }}
          >
            About
          </button>
        </nav>
      </header>
      <main>
        {renderPage()}
      </main>
    </div>
  )
}

// Find the root element in index.html and mount the app
const rootElement = document.getElementById('root')

if (rootElement != null) {
  const root = createRoot(rootElement)
  root.render(
    <React.StrictMode>
      <App appName='Bisoncraft' />
    </React.StrictMode>
  )
} else {
  console.error('Failed to find the root element to mount the React application.')
}
