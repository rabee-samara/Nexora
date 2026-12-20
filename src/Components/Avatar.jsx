// صورة رمزية من الأحرف الأولى للاسم (بدون ملفات صور)
function Avatar({ name, className = 'h-16 w-16 text-xl' }) {
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')

  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-linear-to-br from-primary to-navy font-extrabold text-white ${className}`}
    >
      {initials}
    </span>
  )
}

export default Avatar
