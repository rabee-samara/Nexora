import courses, { categories } from '../data/courses'
import Container from '../Components/Container'
import Button from '../Components/Button'
import SectionTitle from '../Components/SectionTitle'
import CourseCard from '../Components/CourseCard'
import CategoryCard from '../Components/CategoryCard'
import FeatureCard from '../Components/FeatureCard'

const features = [
  { icon: 'play', title: 'دورات عالية الجودة', text: 'دروس مسجّلة بعناية وتمارين عملية تأخذك من الفكرة إلى المشروع.' },
  { icon: 'bars', title: 'تعلّم بمرونة', text: 'ابدأ متى شئت وتقدّم بسرعتك الخاصة، من الجوال أو من الحاسوب.' },
  { icon: 'users', title: 'مجتمع تعليمي داعم', text: 'مدربون ذوو خبرة وزملاء يشاركونك الرحلة ويجيبون عن أسئلتك.' },
  { icon: 'award', title: 'شهادات معتمدة', text: 'احصل على شهادة عند إتمام الدورة تضيفها إلى سيرتك المهنية.' },
]

function Home() {
  const featured = courses.filter((course) => course.featured)
  const averageRating = (courses.reduce((sum, c) => sum + c.rating, 0) / courses.length).toFixed(1)

  const stats = [
    { value: courses.length, label: 'دورة تدريبية' },
    { value: categories.length, label: 'مجالات رئيسية' },
    { value: averageRating, label: 'متوسط تقييم الطلاب' },
  ]

  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden bg-linear-to-b from-soft to-surface">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
          <div className="motion-safe:animate-rise">
            <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-primary ring-1 ring-primary/20">
              منصة التعليم الإلكتروني
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight text-navy md:text-5xl">
              تعلّم بلا حدود
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-navy/70">
              اكتشف دورات البرمجة والتصميم والتسويق، وطوّر مهاراتك مع مدربين ذوي خبرة في منصة واحدة سهلة الاستخدام.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/Courses" size="lg">استكشف الدورات</Button>
              <Button to="/About" variant="outline" size="lg">تعرّف علينا</Button>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-2xl font-extrabold text-navy">{stat.value}</dd>
                  <dt className="text-sm text-navy/60">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <img
            src="/images/hero.svg"
            alt="لابتوب يعرض دورة تعليمية مع كتب وقبعة تخرج"
            width="720"
            height="560"
            className="mx-auto w-full max-w-xl"
          />
        </div>
      </section>

      {/* الدورات المميزة */}
      <Container className="pt-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            className=""
            title="دورات مميزة اخترناها لك"
            description="الدورات الأعلى تقييماً من طلابنا، ابدأ بإحداها اليوم."
          />
          <Button to="/Courses" variant="outline">عرض كل الدورات</Button>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Container>

      {/* التصنيفات */}
      <Container className="pt-16">
        <SectionTitle title="تصفّح حسب المجال" description="اختر المجال الذي يناسب هدفك المهني." />
        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              count={courses.filter((c) => c.category === category.id).length}
            />
          ))}
        </div>
      </Container>

      {/* تعريف بالمنصة */}
      <Container className="pt-16">
        <SectionTitle
          align="center"
          title="لماذا Nexora؟"
          description="نبني تجربة تعليمية تجمع الجودة والمرونة والدعم، لتصل إلى هدفك بثقة."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </Container>

      {/* دعوة لاتخاذ إجراء */}
      <Container className="pt-16">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-8 py-14 text-center text-white md:px-16">
          <div className="absolute -start-20 -top-20 h-64 w-64 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-24 -end-16 h-64 w-64 rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold md:text-4xl">جاهز لتبدأ رحلتك التعليمية؟</h2>
            <p className="mx-auto mt-4 max-w-xl text-white/75">
              سجّل في دورتك الأولى الآن، وتعلّم من مدربين يرافقونك حتى تتقن المهارة.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/Courses" variant="light" size="lg">تصفّح الدورات</Button>
              <Button to="/About" variant="ghost" size="lg">اعرف المزيد</Button>
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}

export default Home
