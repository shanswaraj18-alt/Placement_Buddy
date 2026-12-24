import React, { useState } from 'react'
import PropTypes from 'prop-types'
import MessageList from './MessageList'
import SourceCitations from './SourceCitations'
import ChatInput from './ChatInput'
import { chatAPI } from '../../services/api'
import './ChatInterface.css'

function ChatInterface({ initialMessages = [] }) {
  const [messages, setMessages] = useState(initialMessages)
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async (text) => {
    if (!text.trim() || isLoading) return

    const userMessage = {
      id: `msg-${Date.now()}`,
      messageText: text,
      userRole: 'user',
      timestamp: new Date().toISOString(),
      retrievedDocuments: [],
      sources: [],
    }

    setMessages((previousMessages) => [
      ...previousMessages,
      userMessage,
    ])

    setIsLoading(true)

    try {
      const data = await chatAPI.sendQuery(text)

      const results = data.results || []

      const answer = results.length > 0
        ? results
            .map((item) => item.content)
            .filter(Boolean)
            .join('\n\n')
        : 'I could not find relevant information in the knowledge base. Please try another question.'

      const assistantMessage = {
        id: `msg-${Date.now()}-assistant`,
        messageText: answer,
        userRole: 'assistant',
        timestamp: new Date().toISOString(),
        retrievedDocuments: results,
        sources: results,
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        assistantMessage,
      ])
    } catch (error) {
      console.error('Chat API Error:', error)

      const errorMessage = {
        id: `msg-${Date.now()}-error`,
        messageText: `Sorry, I couldn't connect to Placement Buddy. ${
          error.response?.data?.error ||
          error.message ||
          'Please try again.'
        }`,
        userRole: 'assistant',
        timestamp: new Date().toISOString(),
        retrievedDocuments: [],
        sources: [],
      }

      setMessages((previousMessages) => [
        ...previousMessages,
        errorMessage,
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const latestSources = messages.length > 0
    ? messages[messages.length - 1].sources || []
    : []

  return (
    <div className="chat-interface">
      <MessageList
        messages={messages}
        isLoading={isLoading}
      />

      {latestSources.length > 0 && (
        <SourceCitations sources={latestSources} />
      )}

      <ChatInput
        onSendMessage={handleSendMessage}
        isLoading={isLoading}
      />
    </div>
  )
}

ChatInterface.propTypes = {
  initialMessages: PropTypes.array,
}

export default ChatInterface