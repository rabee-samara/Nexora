import { useLocation } from 'react-router-dom'

// يلفّ الصفحة الحالية: تغيّر المسار يعيد تركيب العنصر فتعمل حركة الدخول
function PageTransition({ children }) {
  const { pathname } = useLocation()

  return (
    <div key={pathname} className="motion-safe:animate-page">
      {children}
    </div>
  )
}

export default PageTransition
