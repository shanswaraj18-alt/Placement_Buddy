import React, { useState } from 'react'
import DocumentUpload from '../components/Documents/DocumentUpload'
import DocumentList from '../components/Documents/DocumentList'
import { mockDocuments } from '../services/mockData'
import './DocumentManagementPage.css'

function DocumentManagementPage() {
  const [documents, setDocuments] = useState(mockDocuments)

  const handleUpload = (files) => {
    const newDocs = files.map((file) => ({
      id: `doc-${Date.now()}-${Math.random()}`,
      fileName: file.name,
      fileSize: file.size,
      uploadTimestamp: new Date().toISOString(),
      processingStatus: 'pending',
      s3Path: `s3://bucket/${file.name}`,
      documentType: 'placement_doc',
      engineeringBranch: 'ALL',
      company: 'General',
    }))
    setDocuments([...newDocs, ...documents])
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      setDocuments(documents.filter((doc) => doc.id !== id))
    }
  }

  const handleView = (id) => {
    console.log('View document:', id)
  }

  const handleSearch = (query) => {
    console.log('Search documents:', query)
  }

  const totalSize = documents.reduce((sum, doc) => sum + doc.fileSize, 0)
  const indexedCount = documents.filter((doc) => doc.processingStatus === 'indexed').length

  return (
    <div className="documents-page">
      <div className="documents-page-header">
        <h1 className="documents-page-title">📚 Document Management</h1>
        <p className="documents-page-subtitle">
          Upload and manage your placement preparation documents
        </p>
        <div className="documents-page-stats">
          <div className="stat-card">
            <span className="stat-label">Total Documents</span>
            <span className="stat-value">{documents.length}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Indexed Documents</span>
            <span className="stat-value">{indexedCount}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Storage Used</span>
            <span className="stat-value">{(totalSize / (1024 * 1024)).toFixed(1)} MB</span>
          </div>
        </div>
      </div>

      <div className="documents-page-upload-section">
        <DocumentUpload onUpload={handleUpload} />
      </div>

      <div className="documents-page-list-section">
        <h2 className="documents-list-title">Your Documents</h2>
        <DocumentList
          documents={documents}
          onDelete={handleDelete}
          onView={handleView}
          onSearch={handleSearch}
        />
      </div>
    </div>
  )
}

export default DocumentManagementPage
