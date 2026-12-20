function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white px-6 py-16 text-center ring-1 ring-navy/10">
      <span className="text-5xl" aria-hidden="true">🔍</span>
      <h2 className="mt-4 text-xl font-bold text-navy">لا توجد دورات مطابقة</h2>
      <p className="mt-2 max-w-md text-navy/70">
        جرّب كلمات مختلفة أو غيّر التصنيف، أو أعد ضبط البحث لعرض كل الدورات.
      </p>
      <button
        onClick={onReset}
        className="mt-6 rounded-full bg-primary px-6 py-2 text-sm font-bold text-white transition hover:bg-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
      >
        إعادة ضبط البحث
      </button>
    </div>
  )
}

export default EmptyState
