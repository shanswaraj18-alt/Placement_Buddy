import React from 'react'
import ChatInterface from '../components/Chat/ChatInterface'
import { mockMessages } from '../services/mockData'
import './ChatPage.css'

function ChatPage() {
  return (
    <div className="chat-page">
      <div className="chat-page-header">
        <h1 className="chat-page-title">
          💬 AI Chat Assistant
        </h1>

        <p className="chat-page-subtitle">
          Ask placement-related questions and get instant answers powered by AI
        </p>
      </div>

      <ChatInterface initialMessages={mockMessages} />
    </div>
  )
}

export default ChatPage