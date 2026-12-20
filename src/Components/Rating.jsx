function Rating({ value, count }) {
  const percent = (value / 5) * 100

  return (
    <div className="flex items-center gap-2" role="img" aria-label={`التقييم ${value} من 5`}>
      <div className="relative inline-block text-lg leading-none" aria-hidden="true">
        <span className="text-navy/15">★★★★★</span>
        <span
          className="absolute inset-y-0 start-0 overflow-hidden whitespace-nowrap text-amber-400"
          style={{ width: `${percent}%` }}
        >
          ★★★★★
        </span>
      </div>
      <span className="font-bold text-navy">{value}</span>
      {count && <span className="text-sm text-navy/60">({count.toLocaleString('en-US')})</span>}
    </div>
  )
}

export default Rating
