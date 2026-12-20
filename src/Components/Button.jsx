import { Link } from 'react-router-dom'

const variants = {
  primary: 'bg-primary text-white hover:bg-navy',
  outline: 'bg-white text-navy ring-1 ring-navy/20 hover:bg-soft',
  light: 'bg-white text-primary hover:bg-soft',
  ghost: 'text-white ring-1 ring-white/40 hover:bg-white/10',
}

const sizes = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

// زر قابل لإعادة الاستخدام: يصبح رابطاً إذا مُرِّر له to
function Button({ to, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}

export default Button
