function SectionTitle({ title, description, align = 'start', className = 'mb-10' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''
  return (
    <div className={`max-w-2xl ${className} ${alignment}`}>
      <h2 className="text-2xl font-extrabold text-navy md:text-3xl">{title}</h2>
      {description && <p className="mt-3 leading-relaxed text-navy/70">{description}</p>}
    </div>
  )
}

export default SectionTitle
