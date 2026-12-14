import React, { useState } from 'react'
import PropTypes from 'prop-types'
import './ErrorMessage.css'

/**
 * Error/Warning/Success Message Component
 * 
 * @param {string} message - Message text content
 * @param {function} onDismiss - Dismiss callback handler
 * @param {string} type - Message type: 'error', 'warning', 'success'
 * @param {boolean} dismissible - Whether message can be dismissed
 * @param {string} icon - Custom icon (can be emoji or text)
 * @param {string} ariaLabel - Accessibility label
 */
function ErrorMessage({ 
  message = '', 
  onDismiss = null,
  type = 'error',
  dismissible = true,
  icon = null,
  ariaLabel = '',
}) {
  const [isVisible, setIsVisible] = useState(true)

  const handleDismiss = () => {
    setIsVisible(false)
    if (onDismiss) {
      onDismiss()
    }
  }

  if (!isVisible || !message) {
    return null
  }

  const defaultIcons = {
    error: '⚠️',
    warning: '⚡',
    success: '✓',
  }

  const displayIcon = icon || defaultIcons[type]
  const alertRole = type === 'error' ? 'alert' : 'status'
  const computedAriaLabel = ariaLabel || `${type} message: ${message}`

  return (
    <div 
      className={`error-message error-${type}`}
      role={alertRole}
      aria-live={type === 'error' ? 'assertive' : 'polite'}
      aria-label={computedAriaLabel}
      animation-direction="slideIn"
    >
      <span className="error-icon" aria-hidden="true">
        {displayIcon}
      </span>
      <span className="error-text">
        {message}
      </span>
      {dismissible && onDismiss && (
        <button 
          className="error-close"
          onClick={handleDismiss}
          aria-label={`Dismiss ${type} message`}
          type="button"
          title="Close"
        >
          <span aria-hidden="true">✕</span>
        </button>
      )}
    </div>
  )
}

ErrorMessage.propTypes = {
  message: PropTypes.string,
  onDismiss: PropTypes.func,
  type: PropTypes.oneOf(['error', 'warning', 'success']),
  dismissible: PropTypes.bool,
  icon: PropTypes.string,
  ariaLabel: PropTypes.string,
}

export default ErrorMessage
