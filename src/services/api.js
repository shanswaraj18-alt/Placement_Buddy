// API Service Layer - Task 022
// This service layer will handle all backend API calls
// Currently using mock data for development

import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// API Endpoints - Documents
export const documentAPI = {
  uploadDocument: (file) => {
    // POST /api/documents/upload
    // Params: FormData with file
    // Returns: { success, documentId, message }
  },

  getDocuments: (params = {}) => {
    // GET /api/documents
    // Params: { page, limit, company, branch, category }
    // Returns: { success, data: [documents], total }
  },

  getDocumentById: (id) => {
    // GET /api/documents/{id}
    // Returns: { success, data: document }
  },

  deleteDocument: (id) => {
    // DELETE /api/documents/{id}
    // Returns: { success, message }
  },

  getDocumentStatus: (id) => {
    // GET /api/documents/{id}/status
    // Returns: { success, status: 'pending|indexed|failed' }
  },
}

// API Endpoints - Chat/Query
export const chatAPI = {
  sendQuery: (message, sessionId = null, filters = {}) => {
    // POST /api/chat
    // Body: { message, sessionId, filters }
    // Returns: { success, response, sources: [documents], sessionId }
  },

  getChatHistory: (sessionId) => {
    // GET /api/chat/history/{sessionId}
    // Returns: { success, messages: [messages] }
  },

  searchDocuments: (query, filters = {}) => {
    // POST /api/search
    // Body: { query, filters }
    // Returns: { success, results: [chunks] }
  },
}

// API Endpoints - Admin
export const adminAPI = {
  getStats: () => {
    // GET /api/admin/stats
    // Returns: { success, stats }
  },

  triggerProcessing: () => {
    // POST /api/admin/process
    // Returns: { success, message }
  },
}

// Error handling and response interceptor
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Server responded with error status
      return Promise.reject({
        code: error.response.status,
        message: error.response.data.message || 'An error occurred',
        data: error.response.data,
      })
    } else if (error.request) {
      // Request made but no response
      return Promise.reject({
        code: 'NO_RESPONSE',
        message: 'No response from server',
      })
    } else {
      // Error in request setup
      return Promise.reject({
        code: 'ERROR',
        message: error.message,
      })
    }
  }
)

export default apiClient
