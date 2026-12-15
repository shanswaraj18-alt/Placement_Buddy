import React from 'react'
import PropTypes from 'prop-types'
import './Loading.css'

/**
 * Loading Spinner Component
 * 
 * @param {string} size - Spinner size: 'sm', 'md', 'lg'
 * @param {string} message - Loading message text
 * @param {string} variant - Loading variant: 'spinner', 'dots', 'bars'
 */
function Loading({ 
  size = 'md', 
  message = 'Loading...',
  variant = 'spinner'
}) {
  return (
    <div className="loading-container" role="status" aria-live="polite" aria-label={message}>
      <div className={`spinner spinner-${size} spinner-${variant}`}>
        <span className="sr-only">{message}</span>
      </div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  )
}

Loading.propTypes = {
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  message: PropTypes.string,
  variant: PropTypes.oneOf(['spinner', 'dots', 'bars']),
}

export default Loading
