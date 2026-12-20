import { categories } from '../data/courses'

function FilterBar({ selected, onSelect }) {
  const items = [{ id: 'all', name: 'الكل' }, ...categories]

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          aria-pressed={selected === c.id}
          className={`rounded-full px-5 py-2 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 ${
            selected === c.id
              ? 'bg-primary text-white'
              : 'bg-white text-navy ring-1 ring-navy/15 hover:bg-soft'
          }`}
        >
          {c.name}
        </button>
      ))}
    </div>
  )
}

export default FilterBar
