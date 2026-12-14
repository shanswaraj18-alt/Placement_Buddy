# Placement Buddy - AI-Powered Placement Preparation Assistant

Placement Buddy is an AI-powered placement preparation assistant that uses Retrieval-Augmented Generation (RAG) to help college students find placement information and prepare for recruitment.

## Project Structure

```
PlacementBuddy/
├── src/
│   ├── components/
│   │   ├── Layout/           # Navigation and layout components
│   │   ├── Home/             # Home page components (Task 006-008)
│   │   ├── Chat/             # Chat interface components (Task 010-014)
│   │   ├── Documents/        # Document management components (Task 016-018)
│   │   └── Common/           # Reusable UI components (Task 004-005)
│   ├── pages/
│   │   ├── HomePage.jsx      # Home page
│   │   ├── ChatPage.jsx      # Chat/search page
│   │   └── DocumentManagementPage.jsx  # Document management page
│   ├── services/
│   │   └── api.js            # API service layer (Task 022)
│   ├── styles/
│   │   ├── global.css        # Global styles and design system
│   │   └── components.css    # Component-specific styles (future)
│   ├── App.jsx               # Main App component with routing
│   └── main.jsx              # React entry point
├── index.html                # HTML entry point
├── vite.config.js            # Vite configuration
├── package.json              # Dependencies and scripts
├── requirements.md           # Functional and non-functional requirements
├── design.md                 # System architecture and design
├── tasks.md                  # Implementation tasks breakdown
└── .gitignore                # Git ignore rules
```

## Task Completion Status

### TASK-001: Initialize React Project ✓ COMPLETED

**What was created:**

1. **React + Vite Setup**
   - Initialized Vite as the build tool
   - Configured React plugin for JSX support
   - Set up hot module replacement (HMR) for fast development

2. **Project Dependencies**
   - React 19.3.1
   - React DOM 19.3.1
   - React Router DOM 7.18.7 (for page routing)
   - Axios 1.22.0 (for API calls)
   - Vite 8.4.2 (build tool)
   - @vitejs/plugin-react (React plugin)

3. **Folder Structure**
   - `/src` - Source code directory
   - `/src/components` - Component folders (Layout, Home, Chat, Documents, Common)
   - `/src/pages` - Page components
   - `/src/services` - Service layer
   - `/src/styles` - CSS files
   - `/public` - Static assets
   - `/dist` - Production build output

4. **Core Files**
   - `index.html` - Main HTML file with root div and script reference
   - `src/main.jsx` - React entry point
   - `src/App.jsx` - Main App component with React Router setup
   - `src/styles/global.css` - Global CSS with design system (colors, spacing, typography)
   - `vite.config.js` - Vite configuration for development and production

5. **Layout Components**
   - `src/components/Layout/Layout.jsx` - Main layout wrapper
   - `src/components/Layout/Navbar.jsx` - Navigation bar
   - `src/components/Layout/Footer.jsx` - Footer component
   - Corresponding CSS files for each

6. **Page Placeholders**
   - `src/pages/HomePage.jsx` - Home page (placeholder)
   - `src/pages/ChatPage.jsx` - Chat page (placeholder)
   - `src/pages/DocumentManagementPage.jsx` - Document management (placeholder)

7. **Configuration Files**
   - `.gitignore` - Git ignore patterns
   - `.env.example` - Environment variables template
   - `package.json` - Project metadata and scripts

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:
   ```bash
   cd PlacementBuddy
   ```

2. Install dependencies (already done):
   ```bash
   npm install
   ```

### Running the Application

**Development Mode** - Fast refresh and hot module reloading:
```bash
npm run dev
```

This will start the development server on `http://localhost:5173` and automatically open it in your browser.

**Production Build** - Create optimized production build:
```bash
npm run build
```

This generates a `dist/` folder with production-ready files.

**Preview Production Build** - Test the production build locally:
```bash
npm run preview
```

## Development Workflow

1. **Start the dev server:**
   ```bash
   npm run dev
   ```

2. **Edit files in the `src/` directory:**
   - Changes save automatically and refresh in the browser
   - No need to restart the server

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Git workflow:**
   - Create feature branches
   - Make changes following the task list
   - Commit to Git

## Current State

✅ **What's Ready:**
- React project structure initialized
- Vite build tool configured
- Core dependencies installed
- Basic routing set up
- Layout components (Navbar, Footer)
- Design system (CSS variables, global styles)
- Production build working

⏳ **Next Steps (Task 002 onwards):**
- Task 002: Set Up Project Structure
- Task 003: Set Up Git Repository
- Task 004: Create Base Components (Button, Input, Loading, ErrorMessage)
- Task 005: Create Layout Components (already started)
- Task 006-009: Build Home Page
- Task 010-015: Build Chat Interface
- Task 016-019: Build Document Management
- Task 020-022: Mock Data and Integration
- Task 023-026: Styling and Polish

## Important Notes

- All three specification documents (requirements.md, design.md, tasks.md) are preserved and unchanged
- This project uses Vite for fast development and optimized production builds
- React Router handles navigation between pages
- CSS uses a design system with CSS variables for consistency
- The project is ready for the next phase of development

## Support

For questions or issues during development, refer to:
- `requirements.md` - What features need to be built
- `design.md` - How the system should be architected
- `tasks.md` - Detailed breakdown of implementation tasks
