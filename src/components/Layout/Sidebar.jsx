import React, { useState } from 'react'
import PropTypes from 'prop-types'
import './Sidebar.css'

/**
 * Sidebar Component
 * 
 * Optional collapsible sidebar for filtering and navigation.
 * Used on chat and document pages for filtering options.
 */
function Sidebar({ 
  isOpen = true, 
  onToggle = null,
  children = null,
  title = 'Filters'
}) {
  const [localIsOpen, setLocalIsOpen] = useState(isOpen)

  const handleToggle = () => {
    setLocalIsOpen(!localIsOpen)
    if (onToggle) {
      onToggle(!localIsOpen)
    }
  }

  return (
    <aside 
      className={`sidebar ${localIsOpen ? 'open' : 'closed'}`}
      role="complementary"
      aria-label={title}
    >
      {/* Sidebar Header with Toggle */}
      <div className="sidebar-header">
        <h3 className="sidebar-title">{title}</h3>
        <button
          className="sidebar-toggle"
          onClick={handleToggle}
          aria-label={`${localIsOpen ? 'Close' : 'Open'} ${title}`}
          aria-expanded={localIsOpen}
        >
          <span className="toggle-icon">≡</span>
        </button>
      </div>

      {/* Sidebar Content */}
      <div className="sidebar-content">
        {children}
      </div>
    </aside>
  )
}

Sidebar.propTypes = {
  isOpen: PropTypes.bool,
  onToggle: PropTypes.func,
  children: PropTypes.node,
  title: PropTypes.string,
}

export default Sidebar
