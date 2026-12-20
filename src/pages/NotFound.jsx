import { useNavigate } from 'react-router-dom'
import Container from '../Components/Container'
import Button from '../Components/Button'

function NotFound() {
  const navigate = useNavigate()

  return (
    <Container className="flex flex-col items-center py-16 text-center">
      <img src="/images/404.svg" alt="" width="520" height="380" className="w-full max-w-sm" />
      <p className="mt-4 text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-extrabold text-navy md:text-3xl">الصفحة التي تبحث عنها غير موجودة</h1>
      <p className="mt-3 max-w-md leading-relaxed text-navy/70">
        قد يكون الرابط خاطئاً أو أن الصفحة نُقلت. عُد إلى الرئيسية أو تصفّح الدورات.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={() => navigate('/')} size="lg">العودة إلى الرئيسية</Button>
        <Button to="/Courses" variant="outline" size="lg">تصفّح الدورات</Button>
      </div>
    </Container>
  )
}

export default NotFound
