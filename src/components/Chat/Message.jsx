import React from 'react'
import PropTypes from 'prop-types'
import './Message.css'

function Message({ id, text, role = 'user', timestamp = null, sources = [] }) {
  const formatTime = (isoString) => {
    if (!isoString) return ''

    const date = new Date(isoString)

    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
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
              <strong className="message-sources-label">
                Retrieved sources:
              </strong>

              <ul className="message-sources-list">
                {sources.map((source, idx) => {
                  const location = source.source || {}

                  const sourceName =
                    location.s3Location?.uri ||
                    location.webLocation?.url ||
                    location.customDocumentLocation?.id ||
                    'Knowledge Base Document'

                  return (
                    <li key={idx} className="message-source-item">
                      {sourceName}
                    </li>
                  )
                })}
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