import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/Common/ScrollToTop'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage'
import SearchPage from './pages/SearchPage'
import ChatPage from './pages/ChatPage'
import DocumentManagementPage from './pages/DocumentManagementPage'
import ComponentShowcase from './pages/ComponentShowcase'
import LayoutShowcase from './pages/LayoutShowcase'

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/documents" element={<DocumentManagementPage />} />
          <Route path="/showcase" element={<ComponentShowcase />} />
          <Route path="/layout-showcase" element={<LayoutShowcase />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
