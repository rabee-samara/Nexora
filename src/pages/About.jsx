import courses, { categories } from '../data/courses'
import Container from '../Components/Container'
import Button from '../Components/Button'
import SectionTitle from '../Components/SectionTitle'
import FeatureCard from '../Components/FeatureCard'

const pillars = [
  { icon: 'target', title: 'رسالتنا', text: 'تمكين الأفراد من اكتساب المهارات التي يحتاجونها لبناء مسارهم المهني، عبر محتوى تعليمي واضح وتطبيقي.' },
  { icon: 'eye', title: 'رؤيتنا', text: 'أن نكون الوجهة الأولى للتعلّم الرقمي في العالم العربي، حيث لا يقف مكان أو وقت أمام رغبتك في التعلّم.' },
  { icon: 'bolt', title: 'أهدافنا', text: 'توسيع مكتبة الدورات، ورفع جودة التجربة التعليمية، وبناء مجتمع من المتعلمين يدعم بعضه بعضاً.' },
]

const values = [
  { icon: 'graduation', title: 'طموحة', text: 'نضع سقفاً عالياً لجودة المحتوى ولنتائج المتعلمين.' },
  { icon: 'bolt', title: 'مبتكرة', text: 'نطوّر تجارب تعليمية جديدة تجعل التعلّم أسهل وأمتع.' },
  { icon: 'award', title: 'موثوقة', text: 'مدربون ذوو خبرة ومحتوى نراجعه باستمرار.' },
  { icon: 'users', title: 'ملهمة', text: 'نحفّزك على الاستمرار حتى تحقق ما تطمح إليه.' },
]

function About() {
  const stats = [
    { value: courses.length, label: 'دورة تدريبية' },
    { value: categories.length, label: 'مجالات رئيسية' },
    { value: courses.reduce((sum, c) => sum + c.lessonsCount, 0), label: 'درساً مسجّلاً' },
  ]

  return (
    <>
      <section className="bg-soft">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold text-navy md:text-4xl">من نحن</h1>
            <p className="mt-5 text-lg leading-loose text-navy/80">
              Nexora شركة رائدة في مجال التعليم الرقمي، تهدف إلى تمكين الأفراد من اكتساب المهارات وتطوير معارفهم من خلال تجارب تعليمية مبتكرة ومحتوى عالي الجودة.
            </p>
            <p className="mt-4 leading-loose text-navy/70">
              بدأت فكرتنا من سؤال بسيط: لماذا يصعب على المتعلم أن يجد دورة جيدة يثق بها؟ فبنينا منصة تجمع دورات مختارة في البرمجة والتصميم والتسويق، يقدمها مدربون يعملون في هذه المجالات فعلاً.
            </p>
          </div>
          <img src="/images/about.svg" alt="درجات صاعدة تنتهي بعلم وقبعة تخرج" width="640" height="480" className="w-full rounded-3xl" />
        </div>
      </section>

      <Container className="pt-16">
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((pillar) => (
            <FeatureCard key={pillar.title} {...pillar} />
          ))}
        </div>
      </Container>

      <Container className="pt-16">
        <SectionTitle
          title="ما الذي يميّز Nexora؟"
          description="قيمنا ترسم طريقة عملنا وطريقة تعاملنا مع كل متعلم."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <FeatureCard key={value.title} {...value} />
          ))}
        </div>
      </Container>

      <Container className="pt-16">
        <dl className="grid gap-6 rounded-3xl bg-navy p-8 text-center text-white sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="text-4xl font-extrabold">{stat.value}</dd>
              <dt className="mt-1 text-white/70">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>

      <Container className="pt-16 text-center">
        <h2 className="text-2xl font-extrabold text-navy md:text-3xl">ابدأ التعلّم مع Nexora اليوم</h2>
        <p className="mx-auto mt-3 max-w-xl text-navy/70">اختر الدورة المناسبة وانطلق نحو هدفك المهني.</p>
        <Button to="/Courses" size="lg" className="mt-8">تصفّح الدورات</Button>
      </Container>
    </>
  )
}

export default About
