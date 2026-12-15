import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import './SearchBar.css'

/**
 * SearchBar Component
 * 
 * Search input with filters for companies and branches
 */
function SearchBar({ onSearch, initialQuery = '', initialCompany = '', initialBranch = '' }) {
  const [query, setQuery] = useState(initialQuery)
  const [selectedCompany, setSelectedCompany] = useState(initialCompany)
  const [selectedBranch, setSelectedBranch] = useState(initialBranch)

  const companies = [
    'Google',
    'Microsoft',
    'Amazon',
    'Apple',
    'Meta',
    'Goldman Sachs',
    'JPMorgan Chase',
    'TCS',
    'Infosys',
    'Accenture',
  ]

  const branches = [
    'Computer Science',
    'Electronics',
    'Mechanical',
    'Civil',
    'Electrical',
    'Information Technology',
  ]

  useEffect(() => {
    if (initialQuery || initialCompany || initialBranch) {
      onSearch(initialQuery, initialCompany, initialBranch)
    }
  }, [])

  const handleSearch = () => {
    onSearch(query, selectedCompany, selectedBranch)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="search-bar-wrapper">
      <div className="search-bar-container">
        <div className="search-input-group">
          <span className="search-input-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search companies, jobs, interview questions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label="Search"
          />
          <button
            className="search-submit-btn"
            onClick={handleSearch}
            aria-label="Search"
          >
            Search
          </button>
        </div>

        {/* Quick Filters */}
        <div className="search-filters">
          {/* Company Filter */}
          <div className="filter-group">
            <label className="filter-label">Company</label>
            <select
              className="filter-select"
              value={selectedCompany}
              onChange={(e) => setSelectedCompany(e.target.value)}
              aria-label="Filter by company"
            >
              <option value="">All Companies</option>
              {companies.map((company) => (
                <option key={company} value={company}>
                  {company}
                </option>
              ))}
            </select>
          </div>

          {/* Branch Filter */}
          <div className="filter-group">
            <label className="filter-label">Branch</label>
            <select
              className="filter-select"
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
              aria-label="Filter by branch"
            >
              <option value="">All Branches</option>
              {branches.map((branch) => (
                <option key={branch} value={branch}>
                  {branch}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}

SearchBar.propTypes = {
  onSearch: PropTypes.func.isRequired,
  initialQuery: PropTypes.string,
  initialCompany: PropTypes.string,
  initialBranch: PropTypes.string,
}

export default SearchBar
