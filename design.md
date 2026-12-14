# Placement Buddy – System Design Document

## 1. Architecture Overview

Placement Buddy uses a modular three-tier architecture:

```
┌─────────────────────────────────────────────────┐
│          Frontend (React.js)                    │
│  ┌──────────────────────────────────────────┐  │
│  │ Home Page │ Chat Interface │ Document    │  │
│  │           │   Management   │ Management  │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
                      │
                      │ HTTPS/REST
                      │
┌─────────────────────────────────────────────────┐
│          Backend (Node.js/Python)               │
│  ┌──────────────────────────────────────────┐  │
│  │ API Gateway │ Lambda Functions           │  │
│  │ - Upload    │ - Process Documents        │  │
│  │ - Query     │ - Generate Embeddings      │  │
│  │ - Chat      │ - Query Knowledge Base     │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
                      │
                      │ AWS SDK
                      │
┌─────────────────────────────────────────────────┐
│          AWS Services Layer                     │
│  ┌──────────────────────────────────────────┐  │
│  │ S3          │ Bedrock Knowledge Base    │  │
│  │ OpenSearch  │ Titan Embeddings          │  │
│  │ Bedrock LLM │ DynamoDB (optional)       │  │
│  └──────────────────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

## 2. Frontend Architecture

### 2.1 Component Structure

```
src/
├── components/
│   ├── Layout/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── Footer.jsx
│   ├── Home/
│   │   ├── HeroSection.jsx
│   │   ├── ExampleQuestions.jsx
│   │   └── SearchBox.jsx
│   ├── Chat/
│   │   ├── ChatInterface.jsx
│   │   ├── MessageList.jsx
│   │   ├── Message.jsx
│   │   ├── SourceCitations.jsx
│   │   └── ChatInput.jsx
│   ├── Documents/
│   │   ├── DocumentUpload.jsx
│   │   ├── DocumentList.jsx
│   │   ├── DocumentCard.jsx
│   │   └── UploadStatus.jsx
│   └── Common/
│       ├── Button.jsx
│       ├── Input.jsx
│       ├── Loading.jsx
│       └── ErrorMessage.jsx
├── pages/
│   ├── HomePage.jsx
│   ├── ChatPage.jsx
│   └── DocumentManagementPage.jsx
├── services/
│   ├── api.js (Backend API calls)
│   ├── mockData.js (Initial mock data)
│   └── documentService.js
├── styles/
│   ├── global.css
│   ├── components.css
│   └── pages.css
├── App.jsx
└── index.jsx
```

### 2.2 Pages and Views

**Home Page**
- Placement Buddy branding and hero section
- Welcome message
- Search/chat input field
- Example placement questions (clickable)
- Quick feature highlights
- Call-to-action to upload documents or start searching

**Chat Page**
- Conversation history display
- Message input area with send button
- Typing indicator
- Source document references
- Filter sidebar (company, branch, category)
- Document upload quick-access

**Document Management Page**
- Upload area (drag-and-drop or file selector)
- Uploaded documents list
- Document status indicators
- Document preview option
- Delete/manage options

### 2.3 State Management

**Local State (React hooks)**
- Chat messages
- Input field value
- Loading states
- Error messages
- Selected filters

**Session Storage (initially)**
- User preferences
- Recent searches
- Filter selections

### 2.4 UI/UX Design

**Color Scheme**
- Primary: Professional blue (#2563EB)
- Secondary: Light gray (#F3F4F6)
- Accent: Green (#10B981)
- Text: Dark gray (#1F2937)

**Responsive Design**
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px, 1440px
- Flexible grid layouts
- Touch-friendly buttons and inputs

## 3. Backend Architecture

### 3.1 API Endpoints

**Documents**
```
POST   /api/documents/upload          - Upload placement document
GET    /api/documents                 - List all documents
GET    /api/documents/{id}            - Get document details
DELETE /api/documents/{id}            - Delete document
GET    /api/documents/{id}/status     - Get processing status
```

**Chat/Query**
```
POST   /api/chat                      - Send question and get response
GET    /api/chat/history/{sessionId}  - Get chat history
POST   /api/search                    - Search documents with filters
```

**Admin**
```
GET    /api/admin/stats               - Upload and query statistics
POST   /api/admin/process             - Trigger batch processing
```

### 3.2 Lambda Functions

**DocumentUploadHandler**
- Receives upload request from API Gateway
- Validates file type and size
- Uploads to S3
- Triggers document processing pipeline
- Returns upload status

**DocumentProcessor**
- Triggered by S3 upload event
- Splits documents into chunks
- Processes text extraction (for PDFs)
- Stores metadata in database
- Initiates embedding generation

**EmbeddingGenerator**
- Calls Titan Embeddings API
- Generates vector embeddings for each chunk
- Stores embeddings in OpenSearch
- Updates document status to "indexed"

**QueryHandler**
- Receives chat/search request
- Calls Bedrock Knowledge Base with query
- Retrieves relevant document chunks
- Generates context window
- Calls Bedrock LLM for response generation
- Formats response with source citations

**ResponseFormatter**
- Formats LLM output with source references
- Extracts document citations
- Builds citation metadata (file name, page, section)
- Returns structured response

### 3.3 Processing Pipeline

```
1. User uploads document
           ↓
2. DocumentUploadHandler validates and stores in S3
           ↓
3. S3 event triggers DocumentProcessor
           ↓
4. Text extraction and chunking
           ↓
5. Chunk metadata stored
           ↓
6. EmbeddingGenerator creates embeddings
           ↓
7. Embeddings stored in OpenSearch
           ↓
8. Document status updated to "indexed"
           ↓
9. User notified (ready for queries)
```

## 4. RAG (Retrieval-Augmented Generation) Flow

### 4.1 Query Processing

```
1. Student submits question
           ↓
2. QueryHandler receives request
           ↓
3. Apply filters (company, branch, category)
           ↓
4. Send query to Bedrock Knowledge Base
           ↓
5. Titan Embeddings converts query to vector
           ↓
6. OpenSearch performs similarity search
           ↓
7. Top-K relevant chunks retrieved (K=5-10)
           ↓
8. Chunks ranked by relevance
           ↓
9. Create context window from top chunks
           ↓
10. Send to Bedrock LLM with prompt template
           ↓
11. LLM generates response based on context
           ↓
12. ResponseFormatter adds source citations
           ↓
13. Response returned to frontend
```

### 4.2 Prompt Template

```
System Role:
You are Placement Buddy, an AI assistant for college placement preparation.
You answer questions ONLY based on the provided placement documents.
You NEVER invent information not present in the documents.
You ALWAYS cite your sources.

If the information is not available in the documents, respond with:
"I couldn't find this information in the available placement documents."

---

Context from Placement Documents:
{RETRIEVED_CHUNKS}

---

Student Question:
{USER_QUESTION}

---

Instructions:
1. Answer based ONLY on the retrieved context
2. If information is insufficient, say so
3. Include source document references
4. Provide clear, concise answers
5. Do not add external knowledge

Answer:
```

## 5. Data Storage Architecture

### 5.1 Amazon S3

**Bucket Structure**
```
s3://placement-buddy-documents/
├── documents/
│   ├── {institution-id}/
│   │   ├── {document-id}/
│   │   │   ├── original.pdf
│   │   │   ├── metadata.json
│   │   │   └── chunks.json
```

**Metadata Storage**
- Document name, size, upload date
- Processing status
- Chunk information
- Associated company/branch tags

### 5.2 Amazon OpenSearch Serverless

**Index Structure**
```
{
  "mappings": {
    "properties": {
      "chunk_id": {"type": "keyword"},
      "document_id": {"type": "keyword"},
      "document_name": {"type": "text"},
      "content": {"type": "text"},
      "content_embedding": {
        "type": "dense_vector",
        "dims": 1536,
        "index": true,
        "similarity": "cosine"
      },
      "page_number": {"type": "integer"},
      "chunk_index": {"type": "integer"},
      "company": {"type": "keyword"},
      "branch": {"type": "keyword"},
      "category": {"type": "keyword"},
      "timestamp": {"type": "date"}
    }
  }
}
```

### 5.3 DynamoDB (Optional)

**Tables**
- `Documents`: Document metadata and status
- `ChatSessions`: Conversation history
- `ProcessingLogs`: Document processing records

## 6. Security Architecture

### 6.1 Authentication & Authorization

- API Gateway resource policies restrict access
- Future: AWS Cognito for user authentication
- IAM roles for service-to-service communication
- Role-based access control (RBAC) for admin functions

### 6.2 Data Security

- S3 encryption at rest (SSE-S3)
- TLS 1.2+ for data in transit
- OpenSearch encryption at rest
- Document validation and sanitization
- API rate limiting per user/IP

### 6.3 Access Control

- S3 bucket policies restrict public access
- Presigned URLs for document access
- API Gateway authentication
- Lambda execution role with least privilege

## 7. Error Handling

### 7.1 Frontend Error Handling

- Display user-friendly error messages
- Retry mechanisms for failed uploads
- Validation before API calls
- Graceful degradation

### 7.2 Backend Error Handling

- Comprehensive logging
- Error classification (client, server, service errors)
- Retry logic for transient failures
- Fallback responses
- Error tracking and monitoring

### 7.3 Error Responses

```json
{
  "success": false,
  "error": {
    "code": "DOCUMENT_PROCESSING_FAILED",
    "message": "Failed to process document",
    "details": "Invalid PDF format"
  }
}
```

## 8. Performance Optimization

### 8.1 Frontend Optimization

- Code splitting by route
- Lazy loading of components
- Image optimization
- CSS minification
- Caching strategies

### 8.2 Backend Optimization

- Document chunking (500-1000 tokens per chunk with overlap)
- Batch embedding generation
- OpenSearch indexing optimization
- Query result caching
- Connection pooling

### 8.3 Scaling Considerations

- Lambda concurrency limits
- OpenSearch instance sizing
- S3 partitioning strategy
- API rate limiting
- Load balancing

## 9. Monitoring & Logging

### 9.1 Metrics

- Document upload success rate
- Query latency (p50, p95, p99)
- Document processing time
- LLM API latency
- Error rates by type
- Storage usage

### 9.2 Logging

- CloudWatch logs for Lambda
- S3 access logs
- API Gateway access logs
- Application-level logging
- Error tracking

## 10. Technology Stack Details

### Frontend

- **React.js** (v18+): UI framework
- **Axios**: HTTP client
- **React Router**: Navigation
- **CSS3**: Styling (or Tailwind CSS for initial UI)

### Backend

- **Node.js** (v18+): Runtime for API layer
- **Python** (v3.11+): For document processing
- **Express.js** or **AWS Lambda**: API layer
- **boto3**: AWS SDK for Python

### AWS Services

- **API Gateway**: REST API management
- **Lambda**: Serverless compute
- **S3**: Document storage
- **Bedrock**: LLM and embeddings
- **OpenSearch Serverless**: Vector search
- **CloudWatch**: Monitoring and logging
- **IAM**: Identity and access management

## 11. Development Phases

### Phase 1: Frontend Setup (Mock Data)

- Create React project structure
- Build UI components
- Integrate mock data
- Test responsive design
- Local development environment

### Phase 2: Backend Setup

- Design and implement API endpoints
- Set up Lambda functions
- Configure API Gateway
- Implement error handling
- Local testing with mock AWS services

### Phase 3: AWS Integration

- Create S3 buckets
- Set up OpenSearch collection
- Configure Bedrock resources
- Implement document processing pipeline
- End-to-end integration testing

### Phase 4: Optimization & Deployment

- Performance optimization
- Security hardening
- Cost analysis
- Production deployment
- Monitoring setup

## 12. Deployment Architecture

### Development Environment

- Local React development server
- Mock API with json-server
- Mock data storage

### Production Environment

- CloudFront for static assets
- API Gateway with Lambda
- S3 for documents
- OpenSearch for vectors
- DynamoDB for metadata
- CloudWatch for monitoring
