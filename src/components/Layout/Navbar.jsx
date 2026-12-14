import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

/**
 * Navbar Component
 * 
 * Main navigation bar with Placement Buddy branding and navigation links.
 * Responsive with mobile menu support.
 */
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        {/* Logo */}
        <Link 
          to="/" 
          className="navbar-logo"
          onClick={closeMobileMenu}
          aria-label="Placement Buddy Home"
        >
          <span className="logo-icon">🎓</span>
          <span className="logo-text">Placement Buddy</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className={`navbar-toggle ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="navbar-menu"
        >
          <span className="hamburger"></span>
          <span className="hamburger"></span>
          <span className="hamburger"></span>
        </button>

        {/* Navigation Menu */}
        <ul 
          className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}
          id="navbar-menu"
        >
          <li className="navbar-item">
            <Link 
              to="/" 
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/chat" 
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Search
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/documents" 
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Documents
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/showcase" 
              className="navbar-link"
              title="Component Showcase - TASK-004"
              onClick={closeMobileMenu}
            >
              Components
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
