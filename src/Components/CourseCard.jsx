import { Link } from 'react-router-dom'
import { categories } from '../data/courses'
import Rating from './Rating'
import Icon from './Icon'

function CourseCard({ course }) {
  const categoryName = categories.find((c) => c.id === course.category)?.name

  return (
    <Link
      to={`/Courses/${course.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
    >
      <div className="relative overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute start-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-primary shadow-sm">
          {categoryName}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="min-h-[3.1rem] text-lg font-bold leading-snug text-navy">{course.title}</h3>

        <div className="flex items-center gap-4 text-xs text-navy/60">
          <span className="flex items-center gap-1">
            <Icon name="clock" className="h-4 w-4" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Icon name="level" className="h-4 w-4" />
            {course.level}
          </span>
        </div>

        <Rating value={course.rating} count={course.reviewsCount} />

        <div className="mt-auto flex items-center justify-between border-t border-surface pt-4">
          <span dir="ltr" className="text-xl font-extrabold text-primary">
            ${course.price}
          </span>
          <span className="flex items-center gap-1 text-sm font-bold text-navy transition group-hover:text-primary">
            التفاصيل
            <Icon name="arrow" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default CourseCard
