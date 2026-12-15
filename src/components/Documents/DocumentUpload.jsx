import React, { useState } from 'react'
import PropTypes from 'prop-types'
import Button from '../Common/Button'
import './DocumentUpload.css'

function DocumentUpload({ onUpload = null, maxFileSize = 10 * 1024 * 1024 }) {
  const [dragActive, setDragActive] = useState(false)
  const [uploading, setUploading] = useState(false)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(e.type === 'dragenter' || e.type === 'dragover')
  }

  const handleFiles = (files) => {
    if (files.length === 0) return

    const fileList = Array.from(files).filter((file) => {
      if (!['application/pdf', 'text/plain'].includes(file.type)) {
        alert(`File ${file.name} is not supported. Please upload PDF or TXT files.`)
        return false
      }
      if (file.size > maxFileSize) {
        alert(`File ${file.name} is too large. Max size: 10MB`)
        return false
      }
      return true
    })

    if (fileList.length === 0) return

    setUploading(true)
    setTimeout(() => {
      if (onUpload) {
        onUpload(fileList)
      }
      setUploading(false)
    }, 1500)
  }

  return (
    <div className="document-upload">
      <div
        className={`document-upload-area ${dragActive ? 'active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={(e) => {
          handleDrag(e)
          handleFiles(e.dataTransfer.files)
        }}
      >
        <span className="document-upload-icon">📤</span>
        <h3 className="document-upload-title">Upload Placement Documents</h3>
        <p className="document-upload-subtitle">
          Drag and drop PDF or TXT files here, or click to select
        </p>
        <input
          type="file"
          multiple
          accept=".pdf,.txt"
          onChange={(e) => handleFiles(e.target.files)}
          disabled={uploading}
          aria-label="Upload documents"
          className="document-upload-input"
        />
        <Button
          variant="primary"
          disabled={uploading}
          type="button"
          onClick={() => document.querySelector('.document-upload-input').click()}
        >
          {uploading ? '⏳ Uploading...' : '📁 Choose Files'}
        </Button>
      </div>
      <p className="document-upload-hint">
        💡 Supported formats: PDF, TXT • Max file size: 10MB
      </p>
    </div>
  )
}

DocumentUpload.propTypes = {
  onUpload: PropTypes.func,
  maxFileSize: PropTypes.number,
}

export default DocumentUpload
