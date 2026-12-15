import React from 'react'
import PropTypes from 'prop-types'
import './Message.css'

/**
 * Message Component - Display individual chat message
 * 
 * @param {string} id - Unique message ID
 * @param {string} text - Message text content
 * @param {string} role - Message role: 'user' or 'assistant'
 * @param {string} timestamp - ISO timestamp
 * @param {array} sources - Array of source citations
 */
function Message({ id, text, role = 'user', timestamp = null, sources = [] }) {
  const formatTime = (isoString) => {
    if (!isoString) return ''
    const date = new Date(isoString)
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    })
  }

  const isUser = role === 'user'

  return (
    <div 
      className={`message message-${role}`}
      role="article"
      aria-label={`Message from ${role}`}
    >
      <div className="message-avatar">
        <span className="message-avatar-icon" aria-hidden="true">
          {isUser ? '👤' : '🤖'}
        </span>
      </div>

      <div className="message-content">
        <div className="message-bubble">
          <p className="message-text">{text}</p>
          
          {sources && sources.length > 0 && (
            <div className="message-sources">
              <strong className="message-sources-label">Sources:</strong>
              <ul className="message-sources-list">
                {sources.map((source, idx) => (
                  <li key={idx} className="message-source-item">
                    {source.documentName} 
                    {source.pageNumber && ` (p. ${source.pageNumber})`}
                    {source.section && ` - ${source.section}`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {timestamp && (
          <span className="message-timestamp">
            {formatTime(timestamp)}
          </span>
        )}
      </div>
    </div>
  )
}

Message.propTypes = {
  id: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
  role: PropTypes.oneOf(['user', 'assistant']),
  timestamp: PropTypes.string,
  sources: PropTypes.arrayOf(PropTypes.object),
}

export default Message
