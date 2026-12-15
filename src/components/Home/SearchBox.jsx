import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'
import Button from '../Common/Button'
import './SearchBox.css'

/**
 * SearchBox Component - Main search input for home page
 * 
 * Features:
 * - Text input with meaningful placeholder
 * - Search icon and button
 * - Enter key submission support
 * - Quick filters for company and branch
 * - Responsive design for mobile/desktop
 * - Navigates to chat page with query on submit
 * 
 * @param {function} onSearch - Optional callback when search is submitted
 */
function SearchBox({ onSearch = null }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [selectedCompany, setSelectedCompany] = useState('')
  const [selectedBranch, setSelectedBranch] = useState('')
  const [isExpanded, setIsExpanded] = useState(false)

  // Mock data for quick filters
  const companies = [
    'Google',
    'Microsoft',
    'Amazon',
    'Apple',
    'Meta',
    'Goldman Sachs',
    'JPMorgan Chase',
    'Uber',
    'TCS',
    'Infosys',
  ]

  const branches = [
    'Computer Science',
    'Electronics',
    'Mechanical',
    'Civil',
    'Electrical',
    'Information Technology',
  ]

  const handleSearch = () => {
    if (query.trim()) {
      // Build search params
      const searchParams = {
        query: query.trim(),
        ...(selectedCompany && { company: selectedCompany }),
        ...(selectedBranch && { branch: selectedBranch }),
      }

      // Call optional callback
      if (onSearch) {
        onSearch(searchParams)
      }

      // Navigate to search page with query
      const params = new URLSearchParams(searchParams)
      navigate(`/search?${params.toString()}`)

      // Reset form
      setQuery('')
      setSelectedCompany('')
      setSelectedBranch('')
      setIsExpanded(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSearch()
    }
  }

  const handleQuickFilter = (filterType, value) => {
    if (filterType === 'company') {
      setSelectedCompany(selectedCompany === value ? '' : value)
    } else if (filterType === 'branch') {
      setSelectedBranch(selectedBranch === value ? '' : value)
    }
  }

  return (
    <div className="search-box">
      {/* Main Search Input */}
      <div className="search-box-input-wrapper">
        <div className="search-box-input-container">
          <span className="search-box-icon" aria-hidden="true">🔍</span>
          <input
            type="text"
            className="search-box-input"
            placeholder="Ask about companies, eligibility, or placement preparation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsExpanded(true)}
            aria-label="Search placement questions"
            aria-describedby="search-box-hint"
          />
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={handleSearch}
          disabled={!query.trim()}
          className="search-box-button"
          ariaLabel="Search"
        >
          Search
        </Button>
      </div>

      {/* Quick Filters Section */}
      {isExpanded && (
        <div className="search-box-filters">
          {/* Company Filter */}
          <div className="search-box-filter-group">
            <label className="search-box-filter-label">Quick Companies</label>
            <div className="search-box-filter-tags">
              {companies.map((company) => (
                <button
                  key={company}
                  className={`search-box-filter-tag ${selectedCompany === company ? 'active' : ''}`}
                  onClick={() => handleQuickFilter('company', company)}
                  type="button"
                  aria-pressed={selectedCompany === company}
                >
                  {company}
                </button>
              ))}
            </div>
          </div>

          {/* Branch Filter */}
          <div className="search-box-filter-group">
            <label className="search-box-filter-label">By Branch</label>
            <div className="search-box-filter-tags">
              {branches.map((branch) => (
                <button
                  key={branch}
                  className={`search-box-filter-tag ${selectedBranch === branch ? 'active' : ''}`}
                  onClick={() => handleQuickFilter('branch', branch)}
                  type="button"
                  aria-pressed={selectedBranch === branch}
                >
                  {branch}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Filters Display */}
          {(selectedCompany || selectedBranch) && (
            <div className="search-box-selected-filters">
              <span className="search-box-selected-label">Filters applied:</span>
              <div className="search-box-selected-tags">
                {selectedCompany && (
                  <span className="search-box-selected-tag">
                    {selectedCompany}
                    <button
                      type="button"
                      className="search-box-selected-tag-remove"
                      onClick={() => setSelectedCompany('')}
                      aria-label={`Remove ${selectedCompany} filter`}
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedBranch && (
                  <span className="search-box-selected-tag">
                    {selectedBranch}
                    <button
                      type="button"
                      className="search-box-selected-tag-remove"
                      onClick={() => setSelectedBranch('')}
                      aria-label={`Remove ${selectedBranch} filter`}
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Help Text */}
          <p className="search-box-hint" id="search-box-hint">
            💡 Tip: Select filters and type your question to get more targeted results.
          </p>
        </div>
      )}
    </div>
  )
}

SearchBox.propTypes = {
  onSearch: PropTypes.func,
}

export default SearchBox
