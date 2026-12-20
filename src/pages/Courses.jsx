import courses from '../data/courses'
import CourseCard from '../Components/CourseCard'
import Container from '../Components/Container'
import SearchBar from '../Components/SearchBar'
import FilterBar from '../Components/FilterBar'
import SortSelect from '../Components/SortSelect'
import EmptyState from '../Components/EmptyState'
import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function Courses() {
  // إذا جاء الزائر من بطاقة تصنيف نبدأ بهذا التصنيف، وإلا "الكل"
  const location = useLocation()
  const [text, setText] = useState('')
  const [category, setCategory] = useState(location.state?.category ?? 'all')
  const [allCourses, setAllCourses] = useState([])
  const [sort, setSort] = useState('default')

  // محاكاة جلب البيانات من الملف المحلي بعد ظهور الصفحة
  useEffect(() => {
    setAllCourses(courses)
  }, [])

  const filtered = allCourses.filter((f) =>
    f.title.toLowerCase().includes(text.toLowerCase()) &&
    (category === 'all' || f.category === category)
  )

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price
    if (sort === 'price-desc') return b.price - a.price
    if (sort === 'rating-asc') return a.rating - b.rating
    if (sort === 'rating-desc') return b.rating - a.rating
    return 0
  })

  const handleReset = () => {
    setText('')
    setCategory('all')
    setSort('default')
  }

  return (
    <>
      <section className="bg-soft">
        <Container>
          <h1 className="text-3xl font-extrabold text-navy md:text-4xl">اكتشف دوراتنا</h1>
          <p className="mt-2 max-w-2xl text-navy/70">
            ابحث عن الدورة التي تناسبك، أو تصفّح حسب المجال.
          </p>

          <div className="mt-6">
            <SearchBar value={text} onChange={setText} />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <FilterBar selected={category} onSelect={setCategory} />
            <SortSelect value={sort} onChange={setSort} />
          </div>
        </Container>
      </section>

      <Container>
        {allCourses.length > 0 && sorted.length === 0 ? (
          <EmptyState onReset={handleReset} />
        ) : (
          <>
            {allCourses.length > 0 && (
              <p className="mb-5 text-sm text-navy/60" aria-live="polite">
                عدد النتائج: {sorted.length}
              </p>
            )}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sorted.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </>
        )}
      </Container>
    </>
  )
}

export default Courses
