import React from 'react'
import PropTypes from 'prop-types'
import Navbar from './Navbar'
import Footer from './Footer'
import './Layout.css'

/**
 * Main Layout Component
 * 
 * Provides consistent layout structure for all pages with:
 * - Sticky header (Navbar)
 * - Flexible main content area
 * - Sticky footer
 * 
 * Uses flexbox to ensure footer stays at bottom even with minimal content.
 */
function Layout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content" role="main">
        {children}
      </main>
      <Footer />
    </div>
  )
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}

export default Layout
