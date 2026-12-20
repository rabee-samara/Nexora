function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="ابحث عن دورة بالاسم..."
      aria-label="البحث عن دورة"
      className="w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-navy outline-none transition placeholder:text-navy/40 focus:border-primary focus:ring-2 focus:ring-primary/30"
    />
  )
}

export default SearchBar
