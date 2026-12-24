import React from 'react'
import PropTypes from 'prop-types'
import './SourceCitations.css'

function SourceCitations({ sources = [], onSourceClick = null }) {
  if (!sources || sources.length === 0) {
    return null
  }

  const getSourceName = (item) => {
    const location = item.source || {}

    return (
      location.s3Location?.uri ||
      location.webLocation?.url ||
      location.customDocumentLocation?.id ||
      'Knowledge Base Document'
    )
  }

  return (
    <section
      className="source-citations"
      role="region"
      aria-label="Source citations"
    >
      <h3 className="source-citations-title">
        📚 Retrieved Sources
      </h3>

      <ul className="source-citations-list">
        {sources.map((item, idx) => (
          <li key={idx} className="source-citation-item">
            <button
              className="source-citation-button"
              onClick={() => onSourceClick?.(item)}
              type="button"
            >
              <div className="source-citation-header">
                <span className="source-citation-document">
                  📄 {getSourceName(item)}
                </span>
              </div>

              {item.content && (
  <div className="source-citation-snippet">
    <em>
      {item.content.length > 200
        ? `${item.content.substring(0, 200)}...`
        : item.content}
    </em>
  </div>
)}

              {typeof item.score === 'number' && (
                <div className="source-citation-score">
                  Relevance: {(item.score * 100).toFixed(1)}%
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
  sources: PropTypes.arrayOf(PropTypes.object),
  onSourceClick: PropTypes.func,
}

export default SourceCitations