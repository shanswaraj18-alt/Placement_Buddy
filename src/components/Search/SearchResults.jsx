import React from 'react'
import PropTypes from 'prop-types'
import './SearchResults.css'

/**
 * SearchResults Component
 * 
 * Displays search results in card format with categories
 */
function SearchResults({ results = [], isLoading = false }) {
  if (isLoading) {
    return (
      <div className="search-results">
        <div className="search-loading">
          <div className="search-loading-spinner"></div>
          <p>Searching...</p>
        </div>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="search-results">
        <div className="search-no-results">
          <span className="search-no-results-icon">🔍</span>
          <h3>No results found</h3>
          <p>Try searching with different keywords or adjust your filters</p>
        </div>
      </div>
    )
  }

  return (
    <div className="search-results">
      <div className="search-results-header">
        <h2>{results.length} results found</h2>
      </div>

      <div className="search-results-grid">
        {results.map((result) => (
          <div key={result.id} className={`search-result-card result-${result.type}`}>
            <div className="result-header">
              <span className="result-type-badge">{getTypeLabel(result.type)}</span>
            </div>

            <h3 className="result-title">{result.title}</h3>
            <p className="result-description">{result.description}</p>

            {result.details && <p className="result-details">{result.details}</p>}

            {result.tags && result.tags.length > 0 && (
              <div className="result-tags">
                {result.tags.map((tag, idx) => (
                  <span key={idx} className="result-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <button className="result-action-btn">
              {getActionLabel(result.type)}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function getTypeLabel(type) {
  const labels = {
    company: '🏢 Company',
    job: '💼 Job',
    question: '❓ Question',
    coding: '💻 Problem',
    resource: '📚 Resource',
  }
  return labels[type] || type
}

function getActionLabel(type) {
  const labels = {
    company: 'View Company',
    job: 'Apply Now',
    question: 'Read Answer',
    coding: 'View Problem',
    resource: 'Open Resource',
  }
  return labels[type] || 'View'
}

SearchResults.propTypes = {
  results: PropTypes.arrayOf(PropTypes.object),
  isLoading: PropTypes.bool,
}

export default SearchResults
