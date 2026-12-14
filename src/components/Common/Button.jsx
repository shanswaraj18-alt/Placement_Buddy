import React from 'react'
import './Button.css'

function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  onClick = null,
  className = '',
  ...props 
}) {
  const buttonClass = `btn btn-${variant} btn-${size} ${className}`
  
  return (
    <button 
      className={buttonClass}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
