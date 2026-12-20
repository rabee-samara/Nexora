import { Link } from 'react-router-dom'
import Icon from './Icon'

// الضغط على التصنيف يفتح صفحة الدورات وهي مفلترة مسبقاً على هذا التصنيف
function CategoryCard({ category, count }) {
  return (
    <Link
      to="/Courses"
      state={{ category: category.id }}
      className="group flex items-center gap-5 rounded-2xl bg-white p-5 ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
    >
      <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-primary to-navy text-white transition duration-300 group-hover:scale-105">
        <Icon name={category.icon} className="h-8 w-8" />
      </span>
      <span className="flex-1">
        <span className="block text-lg font-bold text-navy">{category.name}</span>
        <span className="mt-1 block text-sm text-navy/70">{category.description}</span>
        <span className="mt-2 block text-xs font-bold text-primary">{count} دورات</span>
      </span>
      <Icon name="arrow" className="h-5 w-5 text-navy/40 transition group-hover:-translate-x-1 group-hover:text-primary" />
    </Link>
  )
}

export default CategoryCard
