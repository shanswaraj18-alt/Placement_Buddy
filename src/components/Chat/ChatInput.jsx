import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Button from '../Common/Button'
import './ChatInput.css'

/**
 * ChatInput Component - User input area for chat
 * 
 * Features:
 * - Textarea input field
 * - Send button
 * - Keyboard shortcuts (Enter to send, Shift+Enter for new line)
 * - Character counter (optional)
 * - Loading state
 * 
 * @param {function} onSendMessage - Callback when message is sent
 * @param {boolean} isLoading - Whether waiting for response
 * @param {number} maxLength - Maximum character length
 */
function ChatInput({ onSendMessage, isLoading = false, maxLength = 2000 }) {
  const [message, setMessage] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  const handleKeyDown = (e) => {
    // Enter without Shift = send
    // Shift+Enter = new line
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message.trim())
      setMessage('')
      setIsExpanded(false)
    }
  }

  const isDisabled = !message.trim() || isLoading
  const charCount = message.length
  const isNearLimit = charCount > maxLength * 0.8

  return (
    <div className="chat-input">
      <div className={`chat-input-wrapper ${isExpanded ? 'expanded' : ''}`}>
        <textarea
          className="chat-input-textarea"
          placeholder="Type your question here (Shift+Enter for new line)..."
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, maxLength))}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsExpanded(true)}
          onBlur={() => !message && setIsExpanded(false)}
          disabled={isLoading}
          aria-label="Message input"
          aria-describedby={charCount > 0 ? 'char-count' : undefined}
          rows={isExpanded ? 4 : 2}
        />

        <Button
          variant="primary"
          size="md"
          onClick={handleSend}
          disabled={isDisabled}
          className="chat-input-button"
          type="button"
          ariaLabel="Send message"
        >
          {isLoading ? '⏳' : '📤'}
          <span className="chat-input-button-text">
            {isLoading ? 'Sending...' : 'Send'}
          </span>
        </Button>
      </div>

      {/* Character counter */}
      <div className="chat-input-footer">
        <div
          id="char-count"
          className={`chat-input-counter ${isNearLimit ? 'near-limit' : ''}`}
        >
          {charCount} / {maxLength}
        </div>

        <div className="chat-input-hint">
          💡 Press Enter to send, Shift+Enter for new line
        </div>
      </div>
    </div>
  )
}

ChatInput.propTypes = {
  onSendMessage: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
  maxLength: PropTypes.number,
}

export default ChatInput
