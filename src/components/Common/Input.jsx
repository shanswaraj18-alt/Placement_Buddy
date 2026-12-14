import React from 'react'
import './Input.css'

function Input({ 
  type = 'text',
  placeholder = '',
  value = '',
  onChange = null,
  disabled = false,
  error = '',
  label = '',
  className = '',
  ...props 
}) {
  const inputClass = `input ${error ? 'input-error' : ''} ${className}`
  
  return (
    <div className="input-wrapper">
      {label && <label className="input-label">{label}</label>}
      <input 
        type={type}
        className={inputClass}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />
      {error && <span className="input-error-message">{error}</span>}
    </div>
  )
}

export default Input
