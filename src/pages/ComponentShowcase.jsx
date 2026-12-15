import React, { useState } from 'react'
import { Button, Input, Loading, ErrorMessage } from '../components/Common'
import './ComponentShowcase.css'

/**
 * Component Showcase Page - TASK-004 Demo
 * 
 * This page demonstrates all the base components created in TASK-004:
 * - Button (all variants and sizes)
 * - Input (all types and states)
 * - Loading (all variants and sizes)
 * - ErrorMessage (all types)
 */
function ComponentShowcase() {
  const [inputValue, setInputValue] = useState('')
  const [inputError, setInputError] = useState('')
  const [textareaValue, setTextareaValue] = useState('')
  const [showLoading, setShowLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [errorType, setErrorType] = useState('error')

  const handleInputChange = (e) => {
    setInputValue(e.target.value)
  }

  const validateInput = () => {
    if (!inputValue) {
      setInputError('This field is required')
    } else if (inputValue.length < 3) {
      setInputError('Must be at least 3 characters')
    } else {
      setInputError('')
      alert('Input is valid: ' + inputValue)
    }
  }

  const handleTextareaChange = (e) => {
    setTextareaValue(e.target.value)
  }

  const toggleLoading = () => {
    setShowLoading(!showLoading)
  }

  const showError = (type) => {
    setErrorType(type)
    setErrorMessage(`This is a ${type} message example`)
  }

  const dismissError = () => {
    setErrorMessage('')
  }

  return (
    <div className="showcase-container">
      <div className="showcase-header">
        <h1>TASK-004: Base Components Showcase</h1>
        <p className="showcase-subtitle">
          Demonstration of all reusable base components: Button, Input, Loading, and ErrorMessage
        </p>
      </div>

      {/* Button Component Section */}
      <section className="showcase-section">
        <h2>Button Component</h2>
        
        <div className="showcase-subsection">
          <h3>Primary Variant</h3>
          <div className="showcase-grid">
            <Button size="sm">Small Button</Button>
            <Button size="md">Medium Button</Button>
            <Button size="lg">Large Button</Button>
            <Button disabled>Disabled Button</Button>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Secondary Variant</h3>
          <div className="showcase-grid">
            <Button variant="secondary" size="sm">Small Button</Button>
            <Button variant="secondary" size="md">Medium Button</Button>
            <Button variant="secondary" size="lg">Large Button</Button>
            <Button variant="secondary" disabled>Disabled Button</Button>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Danger Variant</h3>
          <div className="showcase-grid">
            <Button variant="danger" size="sm">Delete</Button>
            <Button variant="danger" size="md">Remove</Button>
            <Button variant="danger" size="lg">Cancel Subscription</Button>
            <Button variant="danger" disabled>Disabled Danger</Button>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Success Variant</h3>
          <div className="showcase-grid">
            <Button variant="success" size="sm">Save</Button>
            <Button variant="success" size="md">Submit</Button>
            <Button variant="success" size="lg">Complete</Button>
            <Button variant="success" disabled>Disabled Success</Button>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Full Width Button</h3>
          <div className="showcase-block">
            <Button fullWidth>Full Width Button</Button>
          </div>
        </div>
      </section>

      {/* Input Component Section */}
      <section className="showcase-section">
        <h2>Input Component</h2>

        <div className="showcase-subsection">
          <h3>Text Input</h3>
          <div className="showcase-block">
            <Input
              label="Regular Input"
              placeholder="Enter some text..."
              value={inputValue}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Input with Validation</h3>
          <div className="showcase-block">
            <Input
              label="Email Address"
              type="email"
              placeholder="your@email.com"
              required
              value={inputValue}
              onChange={handleInputChange}
              error={inputError}
              name="email-input"
            />
            <Button onClick={validateInput} variant="primary" style={{ marginTop: 'var(--spacing-md)' }}>
              Validate Input
            </Button>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Number Input</h3>
          <div className="showcase-block">
            <Input
              label="CGPA Requirement"
              type="number"
              placeholder="7.0"
              min="0"
              max="10"
              step="0.1"
            />
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Textarea Input</h3>
          <div className="showcase-block">
            <Input
              label="Placement Question"
              type="textarea"
              placeholder="Enter your placement-related question..."
              value={textareaValue}
              onChange={handleTextareaChange}
            />
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Disabled Input</h3>
          <div className="showcase-block">
            <Input
              label="Disabled Field"
              placeholder="This field is disabled"
              disabled
            />
          </div>
        </div>
      </section>

      {/* Loading Component Section */}
      <section className="showcase-section">
        <h2>Loading Component</h2>

        <div className="showcase-subsection">
          <h3>Loading Spinner</h3>
          <div className="showcase-grid-loading">
            <div className="showcase-block-loading">
              <Loading size="sm" message="Loading..." />
            </div>
            <div className="showcase-block-loading">
              <Loading size="md" message="Searching documents..." />
            </div>
            <div className="showcase-block-loading">
              <Loading size="lg" message="Processing..." />
            </div>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Loading Variants</h3>
          <div className="showcase-grid-loading">
            <div className="showcase-block-loading">
              <Loading variant="spinner" size="md" message="Spinner" />
            </div>
            <div className="showcase-block-loading">
              <Loading variant="dots" size="md" message="Dots" />
            </div>
            <div className="showcase-block-loading">
              <Loading variant="bars" size="md" message="Bars" />
            </div>
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Toggle Loading State</h3>
          <div className="showcase-block">
            <Button onClick={toggleLoading} variant="primary">
              {showLoading ? 'Stop Loading' : 'Start Loading'}
            </Button>
            {showLoading && (
              <div style={{ marginTop: 'var(--spacing-lg)' }}>
                <Loading size="md" message="Simulating data processing..." />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ErrorMessage Component Section */}
      <section className="showcase-section">
        <h2>ErrorMessage Component</h2>

        <div className="showcase-subsection">
          <h3>Error Message</h3>
          <div className="showcase-block">
            <Button 
              onClick={() => showError('error')} 
              variant="danger"
              size="sm"
            >
              Show Error
            </Button>
            {errorMessage && errorType === 'error' && (
              <ErrorMessage
                message="An error occurred while searching documents. Please try again."
                onDismiss={dismissError}
                type="error"
              />
            )}
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Warning Message</h3>
          <div className="showcase-block">
            <Button 
              onClick={() => showError('warning')} 
              variant="secondary"
              size="sm"
            >
              Show Warning
            </Button>
            {errorMessage && errorType === 'warning' && (
              <ErrorMessage
                message="This document may not contain all placement information."
                onDismiss={dismissError}
                type="warning"
              />
            )}
          </div>
        </div>

        <div className="showcase-subsection">
          <h3>Success Message</h3>
          <div className="showcase-block">
            <Button 
              onClick={() => showError('success')} 
              variant="success"
              size="sm"
            >
              Show Success
            </Button>
            {errorMessage && errorType === 'success' && (
              <ErrorMessage
                message="Document uploaded successfully!"
                onDismiss={dismissError}
                type="success"
              />
            )}
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section className="showcase-section showcase-summary">
        <h2>Summary</h2>
        <div className="showcase-block">
          <p>
            All base components have been implemented with:
          </p>
          <ul className="showcase-list">
            <li><strong>Button Component:</strong> 4 variants (primary, secondary, danger, success) × 3 sizes (sm, md, lg)</li>
            <li><strong>Input Component:</strong> 5 types (text, email, password, number, textarea) with validation and error handling</li>
            <li><strong>Loading Component:</strong> 3 variants (spinner, dots, bars) × 3 sizes (sm, md, lg)</li>
            <li><strong>ErrorMessage Component:</strong> 3 types (error, warning, success) with dismissible option</li>
            <li><strong>Accessibility:</strong> ARIA labels, roles, and semantic HTML throughout</li>
            <li><strong>Responsive Design:</strong> Mobile-friendly with proper touch targets</li>
            <li><strong>PropTypes:</strong> Full prop validation for all components</li>
            <li><strong>Design System:</strong> Consistent colors, spacing, and typography from design.md</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default ComponentShowcase
