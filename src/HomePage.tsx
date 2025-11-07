import React from 'react'

// Define props to receive the navigation function from the parent (App)
interface HomePageProps {
  onNavigate: (page: 'home' | 'about') => void
}

/**
 * The primary landing page component.
 */
const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className='page-content'>
      <h2>Welcome to Bisoncraft!</h2>
      <p>
        This is the main content area for the Home Page. We are thrilled to show off our new React,
        TypeScript, and Sass setup. Everything you see here is bundled and compiled by Webpack.
      </p>
      <p>
        Check out the About Page for more details on this awesome project structure!
      </p>
      <button
        className='nav-button'
        onClick={() => { onNavigate('about') }}
      >
        Go to About Page
      </button>
    </div>
  )
}

export default HomePage
