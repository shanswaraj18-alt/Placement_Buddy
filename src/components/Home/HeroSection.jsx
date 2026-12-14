import React from 'react'
import PropTypes from 'prop-types'
import './HeroSection.css'

/**
 * Hero Section Component (TASK-006)
 * 
 * Main welcome/branding section at the top of the home page.
 * Displays Placement Buddy branding, welcome message, and call-to-action buttons.
 */
function HeroSection({ onSearchClick = null, onUploadClick = null }) {
  return (
    <section className="hero-section" role="region" aria-label="Hero welcome section">
      {/* Background gradient container */}
      <div className="hero-background">
        {/* Decorative shapes */}
        <div className="hero-shape hero-shape-1"></div>
        <div className="hero-shape hero-shape-2"></div>
        <div className="hero-shape hero-shape-3"></div>
      </div>

      {/* Hero content container */}
      <div className="hero-content">
        {/* Hero icon */}
        <div className="hero-icon">🎓</div>

        {/* Main heading */}
        <h1 className="hero-title">
          Placement Buddy
        </h1>

        {/* Subheading/tagline */}
        <p className="hero-tagline">
          AI-Powered Placement Preparation Assistant
        </p>

        {/* Welcome message */}
        <p className="hero-description">
          Find placement information, understand company eligibility criteria, and prepare for recruitment using intelligent document search powered by AI.
        </p>

        {/* Key features highlight */}
        <div className="hero-features">
          <div className="feature-item">
            <span className="feature-icon">🔍</span>
            <span className="feature-text">Search Documents</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">💡</span>
            <span className="feature-text">Company Info</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📋</span>
            <span className="feature-text">Interview Prep</span>
          </div>
        </div>

        {/* Call-to-action buttons */}
        <div className="hero-buttons">
          <button 
            className="hero-button hero-button-primary"
            onClick={onSearchClick}
            aria-label="Start searching placements"
          >
            <span className="button-icon">🔍</span>
            Start Searching
          </button>
          <button 
            className="hero-button hero-button-secondary"
            onClick={onUploadClick}
            aria-label="Upload placement documents"
          >
            <span className="button-icon">📤</span>
            Upload Documents
          </button>
        </div>

        {/* Quick info section */}
        <div className="hero-info">
          <div className="info-item">
            <span className="info-label">Ask Questions About:</span>
            <span className="info-value">Company Eligibility • Interview Prep • Selection Process</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator" aria-hidden="true">
        <span className="scroll-text">Scroll to explore</span>
        <span className="scroll-icon">↓</span>
      </div>
    </section>
  )
}

HeroSection.propTypes = {
  onSearchClick: PropTypes.func,
  onUploadClick: PropTypes.func,
}

export default HeroSection
