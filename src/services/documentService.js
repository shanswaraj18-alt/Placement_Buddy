// Document Service - Task 022
// Higher-level service for document operations

import { getFilteredDocuments } from './mockData'

// Document operations
export const documentService = {
  /**
   * Get all documents with optional filters
   * @param {Object} filters - { company, branch, category, status }
   * @returns {Array} Filtered documents
   */
  getDocuments: (filters = {}) => {
    return getFilteredDocuments(filters)
  },

  /**
   * Get document by ID
   * @param {string} id - Document ID
   * @returns {Object} Document object or null
   */
  getDocumentById: (id) => {
    // Will be implemented with API call
    return null
  },

  /**
   * Upload document
   * @param {File} file - File to upload
   * @returns {Promise} Upload result
   */
  uploadDocument: async (file) => {
    // Will be implemented with API call
    return new Promise((resolve) => {
      resolve({ success: true, documentId: 'doc-new-001' })
    })
  },

  /**
   * Delete document
   * @param {string} id - Document ID
   * @returns {Promise} Deletion result
   */
  deleteDocument: async (id) => {
    // Will be implemented with API call
    return new Promise((resolve) => {
      resolve({ success: true })
    })
  },

  /**
   * Get document processing status
   * @param {string} id - Document ID
   * @returns {string} Status: pending, indexed, failed
   */
  getStatus: (id) => {
    // Will be implemented with API call
    return 'indexed'
  },

  /**
   * Get supported file types
   * @returns {Array} Supported file extensions
   */
  getSupportedTypes: () => {
    return ['.pdf', '.txt', '.doc', '.docx']
  },

  /**
   * Get max file size in bytes
   * @returns {number} Max file size (50 MB)
   */
  getMaxFileSize: () => {
    return 52428800 // 50 MB
  },

  /**
   * Validate file before upload
   * @param {File} file - File to validate
   * @returns {Object} { isValid, error }
   */
  validateFile: (file) => {
    const maxSize = documentService.getMaxFileSize()
    const supportedTypes = documentService.getSupportedTypes()

    if (!file) {
      return { isValid: false, error: 'No file selected' }
    }

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: `File size exceeds maximum limit of 50 MB. Your file: ${(file.size / 1024 / 1024).toFixed(2)} MB`,
      }
    }

    const fileName = file.name.toLowerCase()
    const isValidType = supportedTypes.some((type) => fileName.endsWith(type))

    if (!isValidType) {
      return {
        isValid: false,
        error: `Unsupported file type. Supported types: ${supportedTypes.join(', ')}`,
      }
    }

    return { isValid: true, error: null }
  },
}

export default documentService
