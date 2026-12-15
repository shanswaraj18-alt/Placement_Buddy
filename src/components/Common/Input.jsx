import React, { useState } from 'react'
import PropTypes from 'prop-types'
import './Input.css'

/**
 * Reusable Input Component
 * 
 * @param {string} type - Input type: 'text', 'email', 'password', 'number', 'textarea'
 * @param {string} placeholder - Placeholder text
 * @param {string} value - Input value
 * @param {function} onChange - Change handler function
 * @param {boolean} disabled - Whether input is disabled
 * @param {string} error - Error message to display
 * @param {string} label - Label text
 * @param {string} className - Additional CSS classes
 * @param {string} ariaLabel - Accessibility label
 * @param {boolean} required - Whether field is required
 * @param {string} name - Input name attribute
 * @param {function} onFocus - Focus handler
 * @param {function} onBlur - Blur handler
 */
function Input({ 
  type = 'text',
  placeholder = '',
  value = '',
  onChange = null,
  disabled = false,
  error = '',
  label = '',
  className = '',
  ariaLabel = '',
  required = false,
  name = '',
  onFocus = null,
  onBlur = null,
  ...props 
}) {
  const [isFocused, setIsFocused] = useState(false)
  
  const inputClass = `input ${error ? 'input-error' : ''} ${isFocused ? 'input-focused' : ''} ${className}`.trim()
  
  const handleFocus = (e) => {
    setIsFocused(true)
    if (onFocus) onFocus(e)
  }
  
  const handleBlur = (e) => {
    setIsFocused(false)
    if (onBlur) onBlur(e)
  }
  
  const isTextarea = type === 'textarea'
  const InputComponent = isTextarea ? 'textarea' : 'input'
  
  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label">
          {label}
          {required && <span className="input-required" aria-label="required">*</span>}
        </label>
      )}
      <InputComponent 
        type={!isTextarea ? type : undefined}
        className={inputClass}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label={ariaLabel || label}
        aria-describedby={error ? `${name}-error` : undefined}
        required={required}
        name={name}
        {...props}
      />
      {error && (
        <span 
          className="input-error-message"
          id={`${name}-error`}
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  )
}

Input.propTypes = {
  type: PropTypes.oneOf(['text', 'email', 'password', 'number', 'textarea']),
  placeholder: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  disabled: PropTypes.bool,
  error: PropTypes.string,
  label: PropTypes.string,
  className: PropTypes.string,
  ariaLabel: PropTypes.string,
  required: PropTypes.bool,
  name: PropTypes.string,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
}

export default Input
