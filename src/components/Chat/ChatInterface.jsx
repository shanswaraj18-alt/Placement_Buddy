import React, { useState } from 'react'
import PropTypes from 'prop-types'
import MessageList from './MessageList'
import SourceCitations from './SourceCitations'
import ChatInput from './ChatInput'
import './ChatInterface.css'

/**
 * ChatInterface Component - Main chat conversation interface
 * 
 * @param {array} initialMessages - Initial messages to display
 * @param {function} onSendMessage - Callback when user sends message
 */
function ChatInterface({ initialMessages = [], onSendMessage = null }) {
  const [messages, setMessages] = useState(initialMessages)
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = {
      id: `msg-${Date.now()}`,
      messageText: text,
      userRole: 'user',
      timestamp: new Date().toISOString(),
      retrievedDocuments: [],
      sources: [],
    }
    setMessages([...messages, userMessage])
    setIsLoading(true)

    // Call optional callback
    if (onSendMessage) {
      onSendMessage(text)
    }

    // TODO: Replace this with actual backend API call to AWS Bedrock
    // Expected API call:
    // const response = await fetch('/api/chat', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ 
    //     message: text,
    //     sessionId: sessionId,
    //     filters: { company, branch }
    //   })
    // })

    // Simulate API call delay
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }

  // Get latest sources from last assistant message
  const latestSources = messages.length > 0
    ? messages[messages.length - 1].sources || []
    : []

  return (
    <div className="chat-interface">
      <MessageList messages={messages} isLoading={isLoading} />

      {latestSources.length > 0 && (
        <SourceCitations sources={latestSources} />
      )}

      <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
    </div>
  )
}

ChatInterface.propTypes = {
  initialMessages: PropTypes.arrayOf(PropTypes.object),
  onSendMessage: PropTypes.func,
}

export default ChatInterface
