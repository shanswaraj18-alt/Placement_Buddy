import React from 'react'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import './ExampleQuestions.css'

/**
 * ExampleQuestions Component - Display example placement questions
 * 
 * Features:
 * - Grid/list of clickable question cards
 * - Company and category badges
 * - Click handler navigates to chat with query
 * - Responsive design for mobile/desktop
 * - Smooth hover animations
 * 
 * @param {function} onQuestionClick - Optional callback when question is clicked
 */
function ExampleQuestions({ onQuestionClick = null }) {
  const navigate = useNavigate()

  // Sample questions with metadata
  const exampleQuestions = [
    {
      id: 'q-001',
      question: 'What are the eligibility criteria for TCS recruitment?',
      company: 'TCS',
      category: 'Eligibility',
      icon: '📋',
    },
    {
      id: 'q-002',
      question: 'Tell me about yourself - common interview answer structure',
      company: 'General',
      category: 'Interview Prep',
      icon: '👤',
    },
    {
      id: 'q-003',
      question: 'What are the salary packages for freshers at Amazon?',
      company: 'Amazon',
      category: 'Salary',
      icon: '💰',
    },
    {
      id: 'q-004',
      question: 'How to prepare for aptitude tests in placement drive?',
      company: 'General',
      category: 'Preparation',
      icon: '🧠',
    },
    {
      id: 'q-005',
      question: 'Common technical interview questions asked by Microsoft',
      company: 'Microsoft',
      category: 'Technical',
      icon: '💻',
    },
    {
      id: 'q-006',
      question: 'Group discussion tips and techniques',
      company: 'General',
      category: 'Communication',
      icon: '🗣️',
    },
  ]

  const handleQuestionClick = (question) => {
    // Call optional callback
    if (onQuestionClick) {
      onQuestionClick(question)
    }

    // Navigate to search with query
    const params = new URLSearchParams({ query: question.question })
    navigate(`/search?${params.toString()}`)
  }

  return (
    <section className="example-questions" role="region" aria-label="Example placement questions">
      <div className="example-questions-container">
        <h2 className="example-questions-title">🎯 Example Questions</h2>
        <p className="example-questions-subtitle">
          Click any question to search our placement knowledge base
        </p>

        <div className="example-questions-grid">
          {exampleQuestions.map((q) => (
            <button
              key={q.id}
              className="example-question-card"
              onClick={() => handleQuestionClick(q)}
              type="button"
              aria-label={`Search: ${q.question}`}
            >
              <span className="example-question-icon" aria-hidden="true">
                {q.icon}
              </span>
              <h3 className="example-question-text">{q.question}</h3>
              <div className="example-question-badges">
                <span className="example-question-badge company-badge">{q.company}</span>
                <span className="example-question-badge category-badge">{q.category}</span>
              </div>
            </button>
          ))}
        </div>

        <p className="example-questions-hint">
          💡 These questions are powered by placement documents. Upload more documents to get better results!
        </p>
      </div>
    </section>
  )
}

ExampleQuestions.propTypes = {
  onQuestionClick: PropTypes.func,
}

export default ExampleQuestions
