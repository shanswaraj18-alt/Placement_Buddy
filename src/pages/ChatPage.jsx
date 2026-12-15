import React from 'react'
import ChatInterface from '../components/Chat/ChatInterface'
import { mockMessages } from '../services/mockData'
import './ChatPage.css'

/**
 * Chat Page Component
 * 
 * Dedicated chat interface for AI-powered conversations about placements.
 * Features:
 * - Message input and send button
 * - Conversation history
 * - AI-generated responses
 * - Natural conversation flow
 */
function ChatPage() {
  const handleSendMessage = (message) => {
    console.log('Message sent:', message)
  }

  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <h1 className="chat-page-title">💬 AI Chat Assistant</h1>
        <p className="chat-page-subtitle">
          Ask placement-related questions and get instant answers powered by AI
        </p>
      </div>

      <ChatInterface
        initialMessages={mockMessages}
        onSendMessage={handleSendMessage}
      />
    </div>
  )
}

export default ChatPage
