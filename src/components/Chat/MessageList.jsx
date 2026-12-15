import React, { useEffect, useRef } from 'react'
import PropTypes from 'prop-types'
import Message from './Message'
import Loading from '../Common/Loading'
import './MessageList.css'

/**
 * MessageList Component - Display conversation history
 * 
 * @param {array} messages - Array of message objects
 * @param {boolean} isLoading - Whether waiting for response
 * @param {function} onScroll - Optional callback when user scrolls
 */
function MessageList({ messages = [], isLoading = false, onScroll = null }) {
  const messageListRef = useRef(null)
  const endRef = useRef(null)

  // Auto-scroll to latest message
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleScroll = (e) => {
    if (onScroll) {
      onScroll(e)
    }
  }

  return (
    <div className="message-list" ref={messageListRef} onScroll={handleScroll}>
      <div className="message-list-container">
        {messages.length === 0 && !isLoading && (
          <div className="message-list-empty">
            <span className="message-list-empty-icon">💬</span>
            <h3 className="message-list-empty-title">No messages yet</h3>
            <p className="message-list-empty-text">
              Ask a question about placement preparation to get started!
            </p>
          </div>
        )}

        {messages.map((message) => (
          <Message
            key={message.id}
            id={message.id}
            text={message.messageText}
            role={message.userRole}
            timestamp={message.timestamp}
            sources={message.sources}
          />
        ))}

        {isLoading && (
          <div className="message-list-loading">
            <Loading variant="dots" size="md" />
            <p className="message-list-loading-text">AI is thinking...</p>
          </div>
        )}

        {/* Invisible element to scroll into view */}
        <div ref={endRef} />
      </div>

      {messages.length > 5 && (
        <button
          className="message-list-scroll-button"
          onClick={() => endRef.current?.scrollIntoView({ behavior: 'smooth' })}
          type="button"
          aria-label="Scroll to bottom"
          title="Scroll to bottom"
        >
          ⬇️
        </button>
      )}
    </div>
  )
}

MessageList.propTypes = {
  messages: PropTypes.arrayOf(PropTypes.object),
  isLoading: PropTypes.bool,
  onScroll: PropTypes.func,
}

export default MessageList
