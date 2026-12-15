import React from 'react'
import PropTypes from 'prop-types'
import './SourceCitations.css'

/**
 * SourceCitations Component - Display source document references
 * 
 * @param {array} sources - Array of source citations
 * @param {function} onSourceClick - Optional callback when source is clicked
 */
function SourceCitations({ sources = [], onSourceClick = null }) {
  if (!sources || sources.length === 0) {
    return null
  }

  const handleSourceClick = (source) => {
    if (onSourceClick) {
      onSourceClick(source)
    }
  }

  return (
    <section className="source-citations" role="region" aria-label="Source citations">
      <h3 className="source-citations-title">📚 Referenced Sources</h3>
      
      <ul className="source-citations-list">
        {sources.map((source, idx) => (
          <li key={idx} className="source-citation-item">
            <button
              className="source-citation-button"
              onClick={() => handleSourceClick(source)}
              type="button"
              aria-label={`View ${source.documentName}`}
            >
              <div className="source-citation-header">
                <span className="source-citation-document">
                  📄 {source.documentName}
                </span>
                {source.pageNumber && (
                  <span className="source-citation-page">
                    p. {source.pageNumber}
                  </span>
                )}
              </div>
              
              {source.section && (
                <div className="source-citation-section">
                  <span className="source-citation-section-label">Section:</span>
                  <span className="source-citation-section-value">
                    {source.section}
                  </span>
                </div>
              )}

              {source.snippet && (
                <div className="source-citation-snippet">
                  <em>"{source.snippet}"</em>
                </div>
              )}

              {source.relevanceScore && (
                <div className="source-citation-score">
                  <span className="source-citation-score-label">Relevance:</span>
                  <div className="source-citation-score-bar">
                    <div 
                      className="source-citation-score-fill"
                      style={{ width: `${source.relevanceScore * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

SourceCitations.propTypes = {
  sources: PropTypes.arrayOf(PropTypes.shape({
    documentId: PropTypes.string,
    documentName: PropTypes.string.isRequired,
    pageNumber: PropTypes.number,
    section: PropTypes.string,
    snippet: PropTypes.string,
    relevanceScore: PropTypes.number,
  })),
  onSourceClick: PropTypes.func,
}

export default SourceCitations
