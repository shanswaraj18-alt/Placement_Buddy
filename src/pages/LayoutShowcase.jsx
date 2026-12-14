import React, { useState } from 'react'
import Sidebar from '../components/Layout/Sidebar'
import { Button } from '../components/Common'
import './LayoutShowcase.css'

/**
 * Layout Showcase Page - TASK-005 Demo
 * 
 * Demonstrates the layout components and responsive design:
 * - Navbar (at top, sticky)
 * - Main content area (flexible)
 * - Sidebar (optional, on mobile)
 * - Footer (at bottom)
 */
function LayoutShowcase() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="layout-showcase">
      <h1>TASK-005: Layout Components Showcase</h1>
      <p className="showcase-subtitle">
        Responsive layout with Navbar, Sidebar, Main Content, and Footer
      </p>

      {/* Layout Structure Info */}
      <section className="showcase-section">
        <h2>Layout Structure</h2>
        <div className="showcase-block">
          <p>
            The layout uses a flexbox structure ensuring the footer always stays at the bottom:
          </p>
          <ul className="layout-structure">
            <li>
              <strong>Navbar</strong> - Sticky header with branding and navigation (mobile menu on tablets/phones)
            </li>
            <li>
              <strong>Main Content</strong> - Flexible content area that grows to fill available space
            </li>
            <li>
              <strong>Sidebar</strong> - Optional collapsible sidebar for filters (hidden on mobile, shown on desktop)
            </li>
            <li>
              <strong>Footer</strong> - Sticky footer with links and information
            </li>
          </ul>
        </div>
      </section>

      {/* Responsive Design Info */}
      <section className="showcase-section">
        <h2>Responsive Design</h2>
        <div className="showcase-grid">
          <div className="showcase-card">
            <h3>🖥️ Desktop (1024px+)</h3>
            <ul>
              <li>Navbar with inline menu</li>
              <li>Sidebar visible and fixed</li>
              <li>Content with max-width</li>
              <li>Multi-column footer</li>
            </ul>
          </div>

          <div className="showcase-card">
            <h3>📱 Tablet (768px-1024px)</h3>
            <ul>
              <li>Navbar with mobile menu</li>
              <li>Sidebar hidden by default</li>
              <li>Full-width responsive content</li>
              <li>Stacked footer columns</li>
            </ul>
          </div>

          <div className="showcase-card">
            <h3>📲 Mobile (480px-768px)</h3>
            <ul>
              <li>Hamburger menu toggle</li>
              <li>Overlay sidebar on request</li>
              <li>Touch-friendly sizes</li>
              <li>Optimized for small screens</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Navbar Features */}
      <section className="showcase-section">
        <h2>Navbar Features</h2>
        <div className="showcase-block">
          <ul className="feature-list">
            <li>✅ Sticky positioning (stays at top when scrolling)</li>
            <li>✅ Responsive hamburger menu on mobile</li>
            <li>✅ Logo and branding</li>
            <li>✅ Navigation links with active state</li>
            <li>✅ Smooth menu animations</li>
            <li>✅ Accessible (ARIA labels, semantic HTML)</li>
            <li>✅ Keyboard navigation support</li>
            <li>✅ Touch-friendly menu items (44px+ height)</li>
          </ul>
        </div>
      </section>

      {/* Footer Features */}
      <section className="showcase-section">
        <h2>Footer Features</h2>
        <div className="showcase-block">
          <ul className="feature-list">
            <li>✅ Multi-column layout on desktop</li>
            <li>✅ Stacked layout on mobile</li>
            <li>✅ Brand section with description</li>
            <li>✅ Quick links navigation</li>
            <li>✅ Legal/information links</li>
            <li>✅ Feature highlights</li>
            <li>✅ Social media links</li>
            <li>✅ Copyright information</li>
            <li>✅ Hover effects and transitions</li>
            <li>✅ Accessible (ARIA labels, semantic HTML)</li>
          </ul>
        </div>
      </section>

      {/* Sidebar Demo */}
      <section className="showcase-section">
        <h2>Sidebar Component</h2>
        <div className="showcase-block sidebar-demo">
          <div className="sidebar-toggle-controls">
            <p>Desktop View: Sidebar is always visible</p>
            <p>Tablet/Mobile View: Toggle sidebar to show/hide filters</p>
            <Button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              variant={sidebarOpen ? 'primary' : 'secondary'}
            >
              {sidebarOpen ? 'Close Sidebar' : 'Open Sidebar'}
            </Button>
          </div>

          <div className="sidebar-demo-visual">
            <div className={`sidebar-example ${sidebarOpen ? 'open' : 'closed'}`}>
              <div className="sidebar-example-content">
                <h4>Filters</h4>
                <ul>
                  <li>✓ Filter by Company</li>
                  <li>✓ Filter by Branch</li>
                  <li>✓ Filter by Category</li>
                  <li>✓ Sort by Date</li>
                </ul>
              </div>
            </div>
            <div className="content-example">
              <p>Main Content Area (grows to fill space)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Layout Consistency */}
      <section className="showcase-section">
        <h2>Layout Consistency</h2>
        <div className="showcase-block">
          <p>All pages use the same layout structure for consistency:</p>
          <div className="consistency-grid">
            <div className="page-example">
              <h4>Home Page</h4>
              <p>Hero section with search box and example questions</p>
            </div>
            <div className="page-example">
              <h4>Chat Page</h4>
              <p>Sidebar with filters + message list + input</p>
            </div>
            <div className="page-example">
              <h4>Documents Page</h4>
              <p>Upload area + document list with sidebar filters</p>
            </div>
          </div>
        </div>
      </section>

      {/* Accessibility Features */}
      <section className="showcase-section">
        <h2>Accessibility & Responsive Features</h2>
        <div className="showcase-block">
          <ul className="feature-list">
            <li>✅ Semantic HTML (header, nav, main, footer, aside)</li>
            <li>✅ ARIA roles and labels</li>
            <li>✅ Keyboard navigation (Tab, Enter)</li>
            <li>✅ Focus indicators (outline + shadow)</li>
            <li>✅ Touch-friendly sizes (≥44px minimum)</li>
            <li>✅ Mobile-first CSS approach</li>
            <li>✅ Flexible layouts (no fixed widths)</li>
            <li>✅ Respects prefers-reduced-motion</li>
            <li>✅ Color contrast compliance</li>
            <li>✅ Screen reader support</li>
          </ul>
        </div>
      </section>

      {/* Testing Instructions */}
      <section className="showcase-section">
        <h2>Testing Instructions</h2>
        <div className="showcase-block">
          <h4>Desktop Testing (1024px+):</h4>
          <ul>
            <li>Verify Navbar menu items are inline</li>
            <li>Scroll page - Navbar should stay at top</li>
            <li>Resize browser to 768px</li>
          </ul>

          <h4>Tablet Testing (768px-1024px):</h4>
          <ul>
            <li>Hamburger menu should appear</li>
            <li>Click menu icon to show/hide navigation</li>
            <li>Menu items should be vertical</li>
            <li>Sidebar should be hidden</li>
          </ul>

          <h4>Mobile Testing (480px-768px):</h4>
          <ul>
            <li>Hamburger menu should appear</li>
            <li>Logo text should be hidden (icon only)</li>
            <li>Touch targets should be ≥44px</li>
            <li>Sidebar toggle button should work</li>
            <li>Footer should be single column</li>
          </ul>

          <h4>Keyboard Navigation:</h4>
          <ul>
            <li>Press Tab to navigate through menu items</li>
            <li>Visible focus indicators should appear</li>
            <li>Enter key should activate links/buttons</li>
            <li>All interactive elements should be reachable</li>
          </ul>
        </div>
      </section>

      {/* Summary */}
      <section className="showcase-section showcase-summary">
        <h2>Summary</h2>
        <div className="showcase-block">
          <p>
            All layout components have been implemented with:
          </p>
          <ul className="feature-list">
            <li>✅ Navbar with responsive mobile menu</li>
            <li>✅ Footer with multi-column layout</li>
            <li>✅ Sidebar with toggle functionality</li>
            <li>✅ Main layout wrapper with proper flexbox structure</li>
            <li>✅ Responsive design for all breakpoints (480px, 768px, 1024px)</li>
            <li>✅ Full accessibility (ARIA, semantic HTML, keyboard nav)</li>
            <li>✅ Touch-friendly design (≥44px targets)</li>
            <li>✅ Smooth transitions and animations</li>
            <li>✅ Consistent design system usage</li>
            <li>✅ Production build verified successful</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

export default LayoutShowcase
