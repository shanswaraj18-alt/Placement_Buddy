# Placement Buddy – Requirements Document

## 1. Project Overview

Placement Buddy is an AI-powered placement preparation assistant that uses Retrieval-Augmented Generation (RAG) to help college students find placement information and prepare for recruitment.

**Primary Question Answered:**
"Which companies can I sit for, and what should I prepare?"

## 2. Functional Requirements

### 2.1 Document Management

- **FR-DM-01**: Upload placement documents (PDF, text formats)
- **FR-DM-02**: Store uploaded documents securely in Amazon S3
- **FR-DM-03**: Display list of uploaded documents with metadata
- **FR-DM-04**: Show document processing status (pending, indexed, failed)
- **FR-DM-05**: Support document deletion and management

### 2.2 Search and Retrieval

- **FR-SR-01**: Accept natural language placement-related questions
- **FR-SR-02**: Search across uploaded documents using RAG
- **FR-SR-03**: Retrieve relevant document sections using vector embeddings
- **FR-SR-04**: Support filtering by company name
- **FR-SR-05**: Support filtering by engineering branch
- **FR-SR-06**: Support filtering by document category

### 2.3 Response Generation

- **FR-RG-01**: Generate answers based solely on retrieved document content
- **FR-RG-02**: Display source citations with page numbers and document names
- **FR-RG-03**: Clearly indicate when information is unavailable in documents
- **FR-RG-04**: Show confidence level or relevance of retrieved sections

### 2.4 Chat Interface

- **FR-CI-01**: Display conversation history
- **FR-CI-02**: Support multi-turn conversations
- **FR-CI-03**: Allow users to ask follow-up questions
- **FR-CI-04**: Show loading states during processing
- **FR-CI-05**: Display error messages gracefully

### 2.5 Information Access

- **FR-IA-01**: Answer questions about company eligibility criteria
- **FR-IA-02**: Provide placement dates and timelines
- **FR-IA-03**: Explain selection processes for companies
- **FR-IA-04**: Share interview preparation materials
- **FR-IA-05**: Display salary packages and offer details
- **FR-IA-06**: Show branch-specific requirements

## 3. Non-Functional Requirements

### 3.1 Accuracy and Reliability

- **NFR-AR-01**: Never invent information not present in documents
- **NFR-AR-02**: Distinguish between retrieved and unsupported information
- **NFR-AR-03**: Follow the golden rule: "Not in the files? It says so instead of guessing."

### 3.2 Performance

- **NFR-PF-01**: Process document uploads within reasonable time (< 2 minutes)
- **NFR-PF-02**: Return search results within 5 seconds
- **NFR-PF-03**: Support 100+ concurrent users during peak usage
- **NFR-PF-04**: Handle documents up to 50 MB

### 3.3 Security

- **NFR-SC-01**: Do not expose AWS credentials in frontend code
- **NFR-SC-02**: Use AWS IAM roles for service-to-service communication
- **NFR-SC-03**: Encrypt documents in transit and at rest
- **NFR-SC-04**: Validate uploaded file types and content
- **NFR-SC-05**: Restrict document access to authorized users
- **NFR-SC-06**: Implement rate limiting on API endpoints

### 3.4 Scalability

- **NFR-SL-01**: Scale to handle growing document collections
- **NFR-SL-02**: Support multiple colleges/institutions
- **NFR-SL-03**: Handle batch document uploads
- **NFR-SL-04**: Implement efficient vector storage and retrieval

### 3.5 Usability

- **NFR-US-01**: Responsive design across devices (desktop, tablet, mobile)
- **NFR-US-02**: Clean, modern interface
- **NFR-US-03**: Clear call-to-action buttons
- **NFR-US-04**: Example questions for guidance

### 3.6 Cost Management

- **NFR-CM-01**: Prioritize AWS Free Tier services
- **NFR-CM-02**: Use serverless architecture for cost efficiency
- **NFR-CM-03**: Monitor and log AWS spending
- **NFR-CM-04**: Implement auto-scaling where applicable

## 4. User Roles

### 4.1 Placement Administrator
- Uploads and manages placement documents
- Monitors document processing
- Views upload history
- Manages document access

### 4.2 Student User
- Searches placement information
- Asks placement-related questions
- Views answers with source references
- Accesses document management interface

## 5. Example Use Cases

### UC-01: Student Checks Eligibility
**Actor**: Student  
**Goal**: Determine if eligible for a specific company

**Flow**:
1. Student opens Placement Buddy
2. Student asks: "What are the eligibility criteria for TCS?"
3. System retrieves relevant placement documents
4. System generates answer with source references
5. Student views eligibility requirements

### UC-02: Student Prepares for Interview
**Actor**: Student  
**Goal**: Find interview preparation materials

**Flow**:
1. Student asks: "What DBMS questions have been asked?"
2. System searches placement documents
3. System retrieves DBMS-related interview questions
4. Student views questions with source documents

### UC-03: Administrator Uploads Documents
**Actor**: Placement Administrator  
**Goal**: Add new placement documents to system

**Flow**:
1. Administrator clicks "Upload Documents"
2. Administrator selects PDF files from computer
3. System uploads to S3 and processes
4. System creates vector embeddings
5. Administrator sees "Upload Complete" confirmation

### UC-04: Student Filters by Branch
**Actor**: Student  
**Goal**: Find CSE-specific placement information

**Flow**:
1. Student sets filter: Engineering Branch = "CSE"
2. Student asks: "Which companies are recruiting?"
3. System retrieves only CSE-relevant documents
4. Student views company list with branch information

## 6. Data Model

### 6.1 Core Entities

**Document**
- DocumentID (UUID)
- FileName (String)
- FileSize (Integer)
- UploadTimestamp (DateTime)
- ProcessingStatus (enum: pending, indexed, failed)
- S3Path (String)
- DocumentType (enum: circular, paper, interview_prep, other)
- EngineeringBranch (String, optional)
- Company (String, optional)

**DocumentChunk**
- ChunkID (UUID)
- DocumentID (UUID - Foreign Key)
- Content (Text)
- ChunkIndex (Integer)
- Embedding (Vector)
- PageNumber (Integer, optional)

**ChatMessage**
- MessageID (UUID)
- SessionID (UUID)
- UserRole (enum: student, admin)
- MessageText (String)
- Timestamp (DateTime)
- RetrievedDocuments (List of DocumentID)
- Sources (List of ChunkID)

## 7. Integration Points

### 7.1 AWS Services

- **Amazon S3**: Document storage
- **Amazon Bedrock**: LLM for response generation
- **Amazon Bedrock Knowledge Bases**: RAG orchestration
- **Amazon Titan Embeddings**: Vector embedding generation
- **Amazon OpenSearch Serverless**: Vector storage and search
- **AWS Lambda**: Backend processing
- **API Gateway**: REST API endpoints

### 7.2 Frontend

- React.js for UI framework
- Local state management for mock data
- API client for backend communication

## 8. Constraints

- No paid OpenAI API access
- AWS must be the target cloud provider
- Initial phase uses mock data only
- No AWS resource creation until specification approval
- Modular architecture for progressive AWS integration
- Support for PDF and text formats initially

## 9. Assumptions

- Students have access to placement documents from their college
- Documents are in PDF or text format
- University/college manages user authentication
- AWS Free Tier account is available
- Initial user base: < 1000 concurrent users

## 10. Success Criteria

- Application answers placement questions accurately based on documents
- Every answer includes source references
- No hallucinated information is generated
- Document upload completes within 2 minutes
- Search results return in < 5 seconds
- UI is responsive and intuitive
- Application scales to support 100+ documents
