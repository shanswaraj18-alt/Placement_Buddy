import React, { useState } from 'react'
import PropTypes from 'prop-types'
import SearchBar from './SearchBar'
import SearchResults from './SearchResults'
import './SearchInterface.css'

/**
 * Search Interface Component
 * 
 * Main search page interface with:
 * - Search bar with filters
 * - Category filters
 * - Search results display
 */
function SearchInterface({ initialQuery = '', initialCompany = '', initialBranch = '' }) {
  const [searchResults, setSearchResults] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isLoading, setIsLoading] = useState(false)

  const categories = [
    { id: 'all', label: 'All', icon: '🔍' },
    { id: 'companies', label: 'Companies', icon: '🏢' },
    { id: 'jobs', label: 'Jobs', icon: '💼' },
    { id: 'questions', label: 'Interview Questions', icon: '❓' },
    { id: 'coding', label: 'Coding Problems', icon: '💻' },
    { id: 'resources', label: 'Resources', icon: '📚' },
  ]

  const handleSearch = (query, company, branch) => {
    setIsLoading(true)

    // Simulate search with mock data
    setTimeout(() => {
      const mockResults = generateMockResults(query, company, branch, selectedCategory)
      setSearchResults(mockResults)
      setIsLoading(false)
    }, 500)
  }

  const generateMockResults = (query, company, branch, category) => {
    const allResults = {
      companies: [
        {
          id: 'c1',
          type: 'company',
          title: 'Google',
          category: 'companies',
          description: 'Software Engineer, Cloud Platform Engineer, Product Manager',
          tags: ['Tech', 'Core Sector', 'Highest Salary'],
          details: 'Google is an American multinational technology company known for search, advertising, and cloud services.',
        },
        {
          id: 'c2',
          type: 'company',
          title: 'Microsoft',
          category: 'companies',
          description: 'Software Engineer, Cloud Solution Architect',
          tags: ['Tech', 'Core Sector'],
          details: 'Microsoft is a leading technology company providing software, cloud services, and enterprise solutions.',
        },
        {
          id: 'c3',
          type: 'company',
          title: 'Amazon',
          category: 'companies',
          description: 'Software Engineer, AWS Solutions Architect, Operations Manager',
          tags: ['Tech', 'Core Sector'],
          details: 'Amazon is a global technology company with focus on e-commerce and cloud computing (AWS).',
        },
      ],
      jobs: [
        {
          id: 'j1',
          type: 'job',
          title: 'Senior Software Engineer - Full Stack',
          category: 'jobs',
          description: 'Google - Bangalore | 25-35 LPA | 3+ years experience',
          tags: ['Full Stack', 'Remote', 'High Salary'],
          details: 'Develop scalable web applications using modern tech stack. Work with talented teams globally.',
        },
        {
          id: 'j2',
          type: 'job',
          title: 'Product Manager',
          category: 'jobs',
          description: 'Microsoft - Pune | 20-30 LPA | 2+ years PM experience',
          tags: ['Product', 'On-site'],
          details: 'Lead product strategy and execution. Drive innovation and user growth.',
        },
      ],
      questions: [
        {
          id: 'q1',
          type: 'question',
          title: 'What are the eligibility criteria for Google recruitment?',
          category: 'questions',
          description: 'Commonly asked during placements',
          tags: ['Google', 'Eligibility'],
          details: 'Minimum 60% across all academics, no backlogs. Skills in Data Structures and Algorithms required.',
        },
        {
          id: 'q2',
          type: 'question',
          title: 'Tell me about yourself - Best answer structure',
          category: 'questions',
          description: 'Most asked interview question',
          tags: ['Interview', 'Preparation'],
          details: 'Structure: Introduction → Background → Skills → Interest → Call to action.',
        },
      ],
      coding: [
        {
          id: 'cp1',
          type: 'coding',
          title: 'Two Sum - LeetCode Easy',
          category: 'coding',
          description: 'Given array of integers, find two numbers that add up to target',
          tags: ['Array', 'Hash Map', 'LeetCode'],
          details: 'Time: O(n), Space: O(n). Common interview question for most tech companies.',
        },
        {
          id: 'cp2',
          type: 'coding',
          title: 'Longest Substring Without Repeating Characters',
          category: 'coding',
          description: 'Find longest substring without repeating characters',
          tags: ['String', 'Sliding Window'],
          details: 'Time: O(n), Space: O(min(m,n)). Important for DSA interviews.',
        },
      ],
      resources: [
        {
          id: 'r1',
          type: 'resource',
          title: 'Complete System Design Guide',
          category: 'resources',
          description: 'Learn system design from basics to advanced concepts',
          tags: ['System Design', 'PDF', 'Interview'],
          details: 'Comprehensive guide covering scalability, databases, caching, and microservices.',
        },
        {
          id: 'r2',
          type: 'resource',
          title: 'Placement Preparation Roadmap',
          category: 'resources',
          description: '6-month roadmap to ace placement interviews',
          tags: ['Roadmap', 'Planning', 'Tips'],
          details: 'Month-by-month breakdown of what to study and practice.',
        },
      ],
    }

    // Filter by category
    let results = category === 'all' ? Object.values(allResults).flat() : allResults[category] || []

    // Filter by search query
    if (query) {
      const lowerQuery = query.toLowerCase()
      results = results.filter(
        (r) =>
          r.title.toLowerCase().includes(lowerQuery) ||
          r.description.toLowerCase().includes(lowerQuery)
      )
    }

    // Filter by company
    if (company) {
      results = results.filter((r) => r.description.includes(company) || r.tags?.includes(company))
    }

    return results
  }

  return (
    <div className="search-interface">
      <SearchBar
        onSearch={handleSearch}
        initialQuery={initialQuery}
        initialCompany={initialCompany}
        initialBranch={initialBranch}
      />

      <div className="search-interface-container">
        {/* Category Filter */}
        <div className="search-categories">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`search-category-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={selectedCategory === cat.id}
            >
              <span className="search-category-icon">{cat.icon}</span>
              <span className="search-category-label">{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Results */}
        <SearchResults results={searchResults} isLoading={isLoading} />
      </div>
    </div>
  )
}

SearchInterface.propTypes = {
  initialQuery: PropTypes.string,
  initialCompany: PropTypes.string,
  initialBranch: PropTypes.string,
}

export default SearchInterface
