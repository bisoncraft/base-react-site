import React from 'react'

// Define props to receive the navigation function from the parent (App)
interface AboutPageProps {
  onNavigate: (page: 'home' | 'about') => void
}

/**
 * The secondary page component explaining the tech stack.
 */
const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className='page-content'>
      <h2>About This Setup</h2>
      <p>
        This Single-Page Application (SPA) uses a modern and powerful development stack:
      </p>
      <ul>
        <li>**React & TypeScript:** For component-based, strongly-typed user interfaces.</li>
        <li>**Webpack:** Handles all bundling, including code splitting and asset management.</li>
        <li>**Sass:** Used for efficient and modular styling (SCSS).</li>
        <li>**StandardJS (ESLint):** Enforces a consistent, high-quality code style.</li>
      </ul>
      <button
        className='nav-button primary-nav'
        onClick={() => { onNavigate('home') }}
      >
        Back to Home
      </button>
    </div>
  )
}

export default AboutPage
