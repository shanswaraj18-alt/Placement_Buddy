import React from 'react'
import PropTypes from 'prop-types'
import './Button.css'

/**
 * Reusable Button Component
 * 
 * @param {string} children - Button text content
 * @param {string} variant - Button style variant: 'primary', 'secondary', 'danger', 'success'
 * @param {string} size - Button size: 'sm', 'md', 'lg'
 * @param {boolean} disabled - Whether button is disabled
 * @param {function} onClick - Click handler function
 * @param {string} className - Additional CSS classes
 * @param {string} type - Button type: 'button', 'submit', 'reset'
 * @param {boolean} fullWidth - Whether button should take full width
 * @param {string} ariaLabel - Accessibility label
 */
function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  onClick = null,
  className = '',
  type = 'button',
  fullWidth = false,
  ariaLabel = '',
  ...props 
}) {
  const buttonClass = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`.trim()
  
  return (
    <button 
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
      type={type}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  )
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger', 'success']),
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.oneOf(['button', 'submit', 'reset']),
  fullWidth: PropTypes.bool,
  ariaLabel: PropTypes.string,
}

export default Button
