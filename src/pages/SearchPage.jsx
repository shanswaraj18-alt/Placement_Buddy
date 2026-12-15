import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchInterface from '../components/Search/SearchInterface'
import './SearchPage.css'

/**
 * Search Page Component
 * 
 * Dedicated search page for placement resources.
 * Features:
 * - Search bar with filters
 * - Browse companies, jobs, interview questions, coding problems, resources
 * - View search results
 * - Filter by category
 */
function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('query')
  const company = searchParams.get('company')
  const branch = searchParams.get('branch')

  return (
    <div className="search-page">
      <div className="search-page-header">
        <h1 className="search-page-title">🔍 Search Placements</h1>
        <p className="search-page-subtitle">
          Find companies, interview questions, coding problems, and placement resources
        </p>
      </div>

      <SearchInterface 
        initialQuery={query}
        initialCompany={company}
        initialBranch={branch}
      />
    </div>
  )
}

export default SearchPage
