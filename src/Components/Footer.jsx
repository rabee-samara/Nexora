import { Link } from 'react-router-dom'
import { categories } from '../data/courses'

const linkClass =
  'rounded text-sm text-navy/70 transition hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

function Footer() {
  return (
    <footer className="mt-10 border-t border-navy/10 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <img src="/images/logo.png" alt="Nexora" className="h-12 w-auto" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-navy/70">
            شركة رائدة في مجال التعليم الرقمي، نمكّنك من اكتساب المهارات وتطوير معارفك عبر محتوى عالي الجودة.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-navy">روابط سريعة</h2>
          <ul className="mt-4 space-y-3">
            <li><Link to="/" className={linkClass}>الرئيسية</Link></li>
            <li><Link to="/Courses" className={linkClass}>الدورات</Link></li>
            <li><Link to="/About" className={linkClass}>من نحن</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-navy">التصنيفات</h2>
          <ul className="mt-4 space-y-3">
            {categories.map((c) => (
              <li key={c.id}>
                <Link to="/Courses" state={{ category: c.id }} className={linkClass}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-navy/10 py-5 text-center text-sm text-navy/60">
        © {new Date().getFullYear()} Nexora. جميع الحقوق محفوظة.
      </div>
    </footer>
  )
}

export default Footer
