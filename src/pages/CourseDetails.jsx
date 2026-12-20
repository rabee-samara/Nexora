import { useState, useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import courses, { categories } from '../data/courses'
import Container from '../Components/Container'
import Button from '../Components/Button'
import Rating from '../Components/Rating'
import Icon from '../Components/Icon'
import Modal from '../Components/Modal'
import Curriculum from '../Components/Curriculum'
import InstructorCard from '../Components/InstructorCard'
import CourseCard from '../Components/CourseCard'

// البحث عن الدورة بمعرّفها (null إذا لم توجد)
const findCourse = (id) => courses.find((c) => c.id === Number(id)) ?? null

function CourseDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  // الحالة تبدأ بالدورة نفسها حتى لا تظهر الصفحة فارغة لحظة، null = غير موجودة
  const [course, setCourse] = useState(() => findCourse(id))
  const [modalOpen, setModalOpen] = useState(false)
  const [enrolled, setEnrolled] = useState(false)

  // نجلب الدورة بمعرّفها من الرابط، ونصفّر حالة التسجيل عند الانتقال لدورة أخرى
  useEffect(() => {
    setCourse(findCourse(id))
    setEnrolled(false)
    setModalOpen(false)
  }, [id])

  if (course === null) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-3xl font-extrabold text-navy">الدورة غير موجودة</h1>
        <p className="mt-3 text-navy/70">ربما حُذفت هذه الدورة أو أن الرابط غير صحيح.</p>
        <Button onClick={() => navigate('/Courses')} className="mt-8">العودة إلى الدورات</Button>
      </Container>
    )
  }

  const categoryName = categories.find((c) => c.id === course.category)?.name
  const related = courses.filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3)

  const details = [
    { icon: 'clock', label: 'المدة', value: course.duration },
    { icon: 'book', label: 'عدد الدروس', value: `${course.lessonsCount} درساً` },
    { icon: 'level', label: 'المستوى', value: course.level },
    { icon: 'award', label: 'الشهادة', value: 'شهادة إتمام معتمدة' },
  ]

  return (
    <>
      <section className="bg-soft">
        <Container className="pb-12">
          <nav aria-label="مسار التنقل" className="flex flex-wrap items-center gap-2 text-sm text-navy/70">
            <Link to="/" className="hover:text-primary">الرئيسية</Link>
            <span aria-hidden="true">/</span>
            <Link to="/Courses" className="hover:text-primary">الدورات</Link>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-navy">{course.title}</span>
          </nav>

          <div className="mt-6 max-w-3xl">
            <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-primary ring-1 ring-primary/20">
              {categoryName}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight text-navy md:text-4xl">{course.title}</h1>
            <div className="mt-5">
              <Rating value={course.rating} count={course.reviewsCount} />
            </div>
            <p className="mt-4 text-sm text-navy/70">
              المدرب: <span className="font-bold text-navy">{course.instructor.name}</span>
            </p>
          </div>
        </Container>
      </section>

      <Container className="grid gap-10 lg:grid-cols-3">
        {/* بطاقة التسجيل: تظهر أولاً على الجوال وعلى جانب الصفحة في الشاشات الكبيرة */}
        <aside className="order-first lg:order-last">
          <div className="overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-navy/10 lg:sticky lg:top-24 lg:-mt-32">
            <img src={course.image} alt={course.title} className="aspect-video w-full object-cover" />
            <div className="p-6">
              <p className="text-sm text-navy/60">تكلفة الالتحاق</p>
              <p className="text-4xl font-extrabold text-primary"><span dir="ltr">${course.price}</span></p>

              {enrolled ? (
                <p className="mt-5 flex items-center justify-center gap-2 rounded-full bg-soft py-3 font-bold text-primary">
                  <Icon name="check" className="h-5 w-5" />
                  أنت مسجّل في هذه الدورة
                </p>
              ) : (
                <Button onClick={() => setModalOpen(true)} size="lg" className="mt-5 w-full">
                  سجّل الآن
                </Button>
              )}

              <ul className="mt-6 space-y-4 border-t border-navy/10 pt-6">
                {details.map((item) => (
                  <li key={item.label} className="flex items-center gap-3 text-sm">
                    <Icon name={item.icon} className="h-5 w-5 text-primary" />
                    <span className="text-navy/60">{item.label}</span>
                    <span className="ms-auto font-bold text-navy">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="space-y-12 lg:col-span-2">
          <section>
            <h2 className="text-2xl font-extrabold text-navy">عن الدورة</h2>
            <p className="mt-4 leading-loose text-navy/80">{course.description}</p>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-navy">ماذا ستتعلم؟</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-navy ring-1 ring-navy/10">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-soft text-primary">
                    <Icon name="check" className="h-4 w-4" />
                  </span>
                  {objective}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-navy">المنهج التدريبي</h2>
            <div className="mt-5">
              <Curriculum sections={course.curriculum} />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-navy">المدرب</h2>
            <div className="mt-5">
              <InstructorCard instructor={course.instructor} />
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-navy">تقييمات الطلاب</h2>
            <div className="mt-5 flex flex-wrap items-center gap-8 rounded-2xl bg-white p-6 ring-1 ring-navy/10">
              <div className="text-center">
                <p className="text-5xl font-extrabold text-navy">{course.rating}</p>
                <p className="text-sm text-navy/60">من 5</p>
              </div>
              <div>
                <Rating value={course.rating} />
                <p className="mt-2 text-sm text-navy/70">
                  بناءً على {course.reviewsCount.toLocaleString('en-US')} تقييم من طلاب سابقين
                </p>
              </div>
            </div>
          </section>
        </div>
      </Container>

      {related.length > 0 && (
        <Container className="pt-0">
          <h2 className="mb-6 text-2xl font-extrabold text-navy">دورات أخرى في {categoryName}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <CourseCard key={item.id} course={item} />
            ))}
          </div>
        </Container>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={enrolled ? 'تم تسجيلك بنجاح' : 'تأكيد التسجيل في الدورة'}
      >
        {enrolled ? (
          <>
            <p className="mt-4 leading-relaxed text-navy/70">
              أصبحت مسجّلاً في دورة «{course.title}». نتمنى لك رحلة تعلّم ممتعة.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => navigate('/Courses')}>تصفّح دورات أخرى</Button>
              <Button variant="outline" onClick={() => setModalOpen(false)}>إغلاق</Button>
            </div>
          </>
        ) : (
          <>
            <p className="mt-4 leading-relaxed text-navy/70">
              ستلتحق بدورة «{course.title}» بتكلفة <span dir="ltr" className="font-bold text-navy">${course.price}</span>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => setEnrolled(true)}>تأكيد التسجيل</Button>
              <Button variant="outline" onClick={() => setModalOpen(false)}>إلغاء</Button>
            </div>
          </>
        )}
      </Modal>
    </>
  )
}

export default CourseDetails
