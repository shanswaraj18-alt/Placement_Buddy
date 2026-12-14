// Mock Data for Development - Task 020
// This file contains mock data for initial development with components

// Sample documents
export const mockDocuments = [
  {
    id: 'doc-001',
    fileName: 'TCS Placement Circular 2024',
    fileSize: 2048000,
    uploadTimestamp: '2024-01-15T10:30:00Z',
    processingStatus: 'indexed',
    s3Path: 's3://bucket/tcs-circular-2024.pdf',
    documentType: 'circular',
    engineeringBranch: 'CSE',
    company: 'TCS',
  },
  {
    id: 'doc-002',
    fileName: 'Infosys Interview Questions',
    fileSize: 1024000,
    uploadTimestamp: '2024-01-10T14:20:00Z',
    processingStatus: 'indexed',
    s3Path: 's3://bucket/infosys-interview.pdf',
    documentType: 'interview_prep',
    engineeringBranch: 'CSE',
    company: 'Infosys',
  },
  {
    id: 'doc-003',
    fileName: 'Amazon Eligibility Criteria',
    fileSize: 512000,
    uploadTimestamp: '2024-01-12T09:15:00Z',
    processingStatus: 'pending',
    s3Path: 's3://bucket/amazon-eligibility.pdf',
    documentType: 'circular',
    engineeringBranch: 'ALL',
    company: 'Amazon',
  },
]

// Sample chat messages
export const mockMessages = [
  {
    id: 'msg-001',
    messageId: 'msg-001',
    sessionId: 'session-001',
    userRole: 'student',
    messageText: 'What are the eligibility criteria for TCS?',
    timestamp: '2024-01-15T10:35:00Z',
    retrievedDocuments: ['doc-001'],
    sources: [],
  },
  {
    id: 'msg-002',
    messageId: 'msg-002',
    sessionId: 'session-001',
    userRole: 'assistant',
    messageText: 'Based on the TCS Placement Circular 2024, the eligibility criteria are:\n\n- Minimum CGPA: 7.0\n- Engineering Branch: CSE, ECE, IT, Mechanical\n- Year: Final year students\n- No active backlogs at the time of recruitment',
    timestamp: '2024-01-15T10:36:00Z',
    retrievedDocuments: ['doc-001'],
    sources: [
      {
        documentId: 'doc-001',
        documentName: 'TCS Placement Circular 2024',
        pageNumber: 2,
        section: 'Eligibility Criteria',
        snippet: 'Minimum CGPA: 7.0',
      },
    ],
  },
  {
    id: 'msg-003',
    messageId: 'msg-003',
    sessionId: 'session-001',
    userRole: 'student',
    messageText: 'What about Infosys?',
    timestamp: '2024-01-15T10:37:00Z',
    retrievedDocuments: ['doc-002'],
    sources: [],
  },
  {
    id: 'msg-004',
    messageId: 'msg-004',
    sessionId: 'session-001',
    userRole: 'assistant',
    messageText: "I couldn't find specific eligibility criteria for Infosys in the available placement documents. However, I found interview preparation materials. Would you like to see interview questions asked by Infosys?",
    timestamp: '2024-01-15T10:38:00Z',
    retrievedDocuments: ['doc-002'],
    sources: [],
  },
]

// Sample companies
export const mockCompanies = [
  'TCS',
  'Infosys',
  'Amazon',
  'Google',
  'Microsoft',
  'Accenture',
  'Cognizant',
  'Wipro',
  'HCL Technologies',
  'Capgemini',
]

// Sample engineering branches
export const mockBranches = [
  'CSE',
  'IT',
  'ECE',
  'Mechanical',
  'Civil',
  'Electrical',
  'Electronics',
]

// Sample example questions for home page
export const mockExampleQuestions = [
  'Which companies can I sit for?',
  'What are the eligibility criteria for TCS?',
  'Show me TCS placement papers for CSE',
  'Give me interview questions for DBMS',
  'Which companies have asked aptitude questions?',
  'What should I prepare for Java interviews?',
  'What is the selection process for Amazon?',
  'What are the minimum CGPA requirements?',
]

// Sample search results
export const mockSearchResults = [
  {
    chunkId: 'chunk-001',
    documentId: 'doc-001',
    documentName: 'TCS Placement Circular 2024',
    content: 'TCS is recruiting for Software Developer positions in CSE, IT, and ECE branches.',
    relevanceScore: 0.95,
    pageNumber: 1,
    chunkIndex: 0,
  },
  {
    chunkId: 'chunk-002',
    documentId: 'doc-001',
    documentName: 'TCS Placement Circular 2024',
    content: 'Minimum CGPA requirement is 7.0. No active backlogs allowed.',
    relevanceScore: 0.92,
    pageNumber: 2,
    chunkIndex: 1,
  },
  {
    chunkId: 'chunk-003',
    documentId: 'doc-002',
    documentName: 'Infosys Interview Questions',
    content: 'Common interview questions include data structures, algorithms, and system design.',
    relevanceScore: 0.78,
    pageNumber: 5,
    chunkIndex: 3,
  },
]

// Function to get documents with filters
export const getFilteredDocuments = (filters = {}) => {
  let filtered = [...mockDocuments]

  if (filters.company) {
    filtered = filtered.filter((doc) => doc.company === filters.company)
  }

  if (filters.branch) {
    filtered = filtered.filter(
      (doc) => doc.engineeringBranch === filters.branch || doc.engineeringBranch === 'ALL'
    )
  }

  if (filters.category) {
    filtered = filtered.filter((doc) => doc.documentType === filters.category)
  }

  if (filters.status) {
    filtered = filtered.filter((doc) => doc.processingStatus === filters.status)
  }

  return filtered
}

// Function to simulate search
export const simulateSearch = (query, filters = {}) => {
  // Simple mock search - returns relevant results based on query keywords
  const keywords = query.toLowerCase().split(' ')
  const results = mockSearchResults.filter((result) => {
    const content = result.content.toLowerCase()
    return keywords.some((keyword) => content.includes(keyword))
  })

  return results.length > 0 ? results : mockSearchResults.slice(0, 2)
}

// Function to simulate AI response
export const simulateAIResponse = (query, documents) => {
  const mockResponses = {
    eligibility: 'Based on the placement documents, the typical eligibility criteria include a minimum CGPA of 7.0 and no active backlogs.',
    companies: `${mockCompanies.slice(0, 5).join(', ')} are among the companies recruiting this season based on the uploaded documents.`,
    preparation: 'For interview preparation, focus on data structures, algorithms, system design, and core subject concepts relevant to your branch.',
    default:
      'I found some relevant information in the placement documents. Please refer to the sources cited below for more details.',
  }

  let response = mockResponses.default

  if (query.toLowerCase().includes('eligible')) {
    response = mockResponses.eligibility
  } else if (query.toLowerCase().includes('company') || query.toLowerCase().includes('companies')) {
    response = mockResponses.companies
  } else if (query.toLowerCase().includes('prepare')) {
    response = mockResponses.preparation
  }

  return response
}
