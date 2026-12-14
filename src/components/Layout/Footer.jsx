import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

/**
 * Footer Component
 * 
 * Application footer with navigation links, branding, and legal information.
 * Responsive multi-column layout on desktop, stacked on mobile.
 */
function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer-container">
        {/* Footer Content - Multiple Columns */}
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-section footer-brand">
            <h4 className="footer-title">
              <span className="footer-icon">🎓</span>
              Placement Buddy
            </h4>
            <p className="footer-description">
              AI-powered placement preparation assistant helping students find placement information and prepare for recruitment.
            </p>
          </div>

          {/* Quick Links Section */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-list">
              <li>
                <Link to="/" className="footer-link">Home</Link>
              </li>
              <li>
                <Link to="/chat" className="footer-link">Search Placements</Link>
              </li>
              <li>
                <Link to="/documents" className="footer-link">Documents</Link>
              </li>
              <li>
                <Link to="/showcase" className="footer-link">Components</Link>
              </li>
            </ul>
          </div>

          {/* Information Section */}
          <div className="footer-section">
            <h4 className="footer-title">Information</h4>
            <ul className="footer-list">
              <li>
                <a href="#about" className="footer-link">About</a>
              </li>
              <li>
                <a href="#privacy" className="footer-link">Privacy Policy</a>
              </li>
              <li>
                <a href="#terms" className="footer-link">Terms of Service</a>
              </li>
              <li>
                <a href="#contact" className="footer-link">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* Features Section */}
          <div className="footer-section">
            <h4 className="footer-title">Features</h4>
            <ul className="footer-list">
              <li>
                <span className="footer-link feature-item">✓ Document Search</span>
              </li>
              <li>
                <span className="footer-link feature-item">✓ Interview Prep</span>
              </li>
              <li>
                <span className="footer-link feature-item">✓ Eligibility Check</span>
              </li>
              <li>
                <span className="footer-link feature-item">✓ Company Info</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom - Copyright and Links */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {currentYear} Placement Buddy. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="#twitter" className="social-link" aria-label="Twitter">
              𝕏
            </a>
            <a href="#linkedin" className="social-link" aria-label="LinkedIn">
              in
            </a>
            <a href="#github" className="social-link" aria-label="GitHub">
              ⚙
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
