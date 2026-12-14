import React from 'react'
import './ErrorMessage.css'

function ErrorMessage({ 
  message = '', 
  onDismiss = null,
  type = 'error'
}) {
  return (
    <div className={`error-message error-${type}`}>
      <span className="error-icon">⚠️</span>
      <span className="error-text">{message}</span>
      {onDismiss && (
        <button 
          className="error-close"
          onClick={onDismiss}
          aria-label="Dismiss error"
        >
          ✕
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
