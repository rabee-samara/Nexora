import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Button from './Button'
import Icon from './Icon'

const links = [
  { to: '/', label: 'الرئيسية', end: true },
  { to: '/Courses', label: 'الدورات' },
  { to: '/About', label: 'من نحن' },
]

function Navbar() {
  const [open, setOpen] = useState(false)

  // نمط الرابط: النشط له خلفية ولون مميزان
  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 ${
      isActive ? 'bg-soft text-primary' : 'text-navy hover:bg-surface hover:text-primary'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3" aria-label="التنقل الرئيسي">
        <Link
          to="/"
          aria-label="Nexora - الصفحة الرئيسية"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <img src="/images/logo.png" alt="Nexora - Learn Beyond Limits" className="h-11 w-auto" />
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <Button to="/Courses" className="hidden md:inline-flex">
          ابدأ الآن
        </Button>

        <button
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
          className="grid h-11 w-11 place-items-center rounded-xl text-navy ring-1 ring-navy/15 transition hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 md:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="h-6 w-6" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-navy/10 bg-white px-6 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <Button to="/Courses" onClick={() => setOpen(false)} className="mt-4 w-full">
            ابدأ الآن
          </Button>
        </div>
      )}
    </header>
  )
}

export default Navbar
