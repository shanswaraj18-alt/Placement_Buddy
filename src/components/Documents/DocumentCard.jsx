import React from 'react'
import PropTypes from 'prop-types'
import Button from '../Common/Button'
import './DocumentCard.css'

function DocumentCard({ 
  id, 
  fileName, 
  fileSize, 
  uploadTimestamp, 
  processingStatus,
  onDelete = null,
  onView = null 
}) {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes, k))
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const formatDate = (isoString) => {
    const date = new Date(isoString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    })
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'indexed':
        return '✅'
      case 'pending':
        return '⏳'
      case 'failed':
        return '❌'
      default:
        return '📄'
    }
  }

  const getFileIcon = (name) => {
    if (name.endsWith('.pdf')) return '📕'
    if (name.endsWith('.txt')) return '📄'
    return '📋'
  }

  return (
    <div className={`document-card document-card-${processingStatus}`}>
      <div className="document-card-header">
        <span className="document-card-icon">{getFileIcon(fileName)}</span>
        <h3 className="document-card-title">{fileName}</h3>
        <span className="document-card-status" title={processingStatus}>
          {getStatusIcon(processingStatus)}
        </span>
      </div>

      <div className="document-card-meta">
        <div className="document-card-meta-item">
          <span className="document-card-meta-label">Size:</span>
          <span className="document-card-meta-value">{formatFileSize(fileSize)}</span>
        </div>
        <div className="document-card-meta-item">
          <span className="document-card-meta-label">Uploaded:</span>
          <span className="document-card-meta-value">{formatDate(uploadTimestamp)}</span>
        </div>
        <div className="document-card-meta-item">
          <span className="document-card-meta-label">Status:</span>
          <span className={`document-card-meta-value status-${processingStatus}`}>
            {processingStatus.charAt(0).toUpperCase() + processingStatus.slice(1)}
          </span>
        </div>
      </div>

      <div className="document-card-actions">
        {onView && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onView(id)}
            type="button"
          >
            View
          </Button>
        )}
        {onDelete && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(id)}
            type="button"
          >
            Delete
          </Button>
        )}
      </div>
    </div>
  )
}

DocumentCard.propTypes = {
  id: PropTypes.string.isRequired,
  fileName: PropTypes.string.isRequired,
  fileSize: PropTypes.number.isRequired,
  uploadTimestamp: PropTypes.string.isRequired,
  processingStatus: PropTypes.oneOf(['pending', 'indexed', 'failed']),
  onDelete: PropTypes.func,
  onView: PropTypes.func,
}

DocumentCard.defaultProps = {
  processingStatus: 'pending',
}

export default DocumentCard
