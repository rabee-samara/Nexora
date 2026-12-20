import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// عند تغيير الصفحة نعود لأعلاها بدل أن تبقى في موضع التمرير السابق
function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

  return null
}

export default ScrollToTop
