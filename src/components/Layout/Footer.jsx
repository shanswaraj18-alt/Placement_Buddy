import React from 'react'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Placement Buddy</h4>
            <p>AI-powered placement preparation assistant for students</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/chat">Search</a></li>
              <li><a href="/documents">Documents</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Information</h4>
            <ul>
              <li><a href="/">About</a></li>
              <li><a href="/">Privacy Policy</a></li>
              <li><a href="/">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Placement Buddy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
