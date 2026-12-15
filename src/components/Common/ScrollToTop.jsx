import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * ScrollToTop Component
 * 
 * Automatically scrolls the page to the top (0, 0) whenever the route changes.
 * Uses immediate and delayed calls to ensure proper scroll regardless of page load timing.
 * 
 * Integration:
 * <BrowserRouter>
 *   <ScrollToTop />
 *   <Layout>
 *     <Routes>
 *       ...
 *     </Routes>
 *   </Layout>
 * </BrowserRouter>
 */
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Scroll immediately
    window.scrollTo(0, 0)
    
    // Also schedule with setTimeout to handle async rendering
    const scrollTimer = setTimeout(() => {
      window.scrollTo(0, 0)
    }, 0)
    
    // And one more time after a small delay for heavy pages
    const scrollTimer2 = setTimeout(() => {
      window.scrollTo(0, 0)
    }, 50)
    
    return () => {
      clearTimeout(scrollTimer)
      clearTimeout(scrollTimer2)
    }
  }, [pathname])

  return null
}

export default ScrollToTop
