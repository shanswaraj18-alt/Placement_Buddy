import React, { useState } from 'react'
import PropTypes from 'prop-types'
import DocumentCard from './DocumentCard'
import './DocumentList.css'

function DocumentList({ 
  documents = [], 
  onDelete = null,
  onView = null,
  onSearch = null 
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')

  const filteredDocs = documents.filter((doc) =>
    doc.fileName.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sortedDocs = [...filteredDocs].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.fileName.localeCompare(b.fileName)
      case 'size':
        return b.fileSize - a.fileSize
      case 'date':
      default:
        return new Date(b.uploadTimestamp) - new Date(a.uploadTimestamp)
    }
  })

  if (documents.length === 0) {
    return (
      <div className="document-list-empty">
        <span className="document-list-empty-icon">📂</span>
        <h3 className="document-list-empty-title">No documents uploaded yet</h3>
        <p className="document-list-empty-text">
          Upload placement documents to start searching and get better results.
        </p>
      </div>
    )
  }

  return (
    <div className="document-list">
      <div className="document-list-controls">
        <input
          type="text"
          className="document-list-search"
          placeholder="Search documents..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
            if (onSearch) onSearch(e.target.value)
          }}
          aria-label="Search documents"
        />

        <select
          className="document-list-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort documents"
        >
          <option value="date">Sort by: Date (Newest)</option>
          <option value="name">Sort by: Name</option>
          <option value="size">Sort by: Size</option>
        </select>
      </div>

      {sortedDocs.length === 0 ? (
        <div className="document-list-no-results">
          <p>No documents match your search.</p>
        </div>
      ) : (
        <div className="document-list-grid">
          {sortedDocs.map((doc) => (
            <DocumentCard
              key={doc.id}
              {...doc}
              onDelete={onDelete}
              onView={onView}
            />
          ))}
        </div>
      )}

      <div className="document-list-stats">
        <span>{sortedDocs.length} document(s)</span>
        <span>
          {(sortedDocs.reduce((sum, doc) => sum + doc.fileSize, 0) / (1024 * 1024)).toFixed(1)} MB total
        </span>
      </div>
    </div>
  )
}

DocumentList.propTypes = {
  documents: PropTypes.arrayOf(PropTypes.object),
  onDelete: PropTypes.func,
  onView: PropTypes.func,
  onSearch: PropTypes.func,
}

export default DocumentList
