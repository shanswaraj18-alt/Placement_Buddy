import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎓</span>
          Placement Buddy
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/chat" className="navbar-link">Search</Link>
          </li>
          <li className="navbar-item">
            <Link to="/documents" className="navbar-link">Documents</Link>
          </li>
          <li className="navbar-item">
            <Link to="/showcase" className="navbar-link" title="TASK-004 Demo">Components</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
