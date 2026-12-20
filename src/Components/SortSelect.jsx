function SortSelect({ value, onChange }) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      aria-label="ترتيب الدورات"
      className="rounded-xl border border-navy/20 bg-white px-4 py-3 text-sm font-bold text-navy outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30"
    >
      <option value="default">الترتيب الافتراضي</option>
      <option value="price-asc">السعر: من الأقل</option>
      <option value="price-desc">السعر: من الأعلى</option>
      <option value="rating-asc">التقييم: من الأقل</option>
      <option value="rating-desc">التقييم: من الأعلى</option>
    </select>
  )
}

export default SortSelect
