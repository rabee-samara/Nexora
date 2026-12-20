import { useState } from 'react'
import Icon from './Icon'

// المنهج التدريبي: أقسام قابلة للطي (useState يحدد القسم المفتوح)
function Curriculum({ sections }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="divide-y divide-navy/10 overflow-hidden rounded-2xl bg-white ring-1 ring-navy/10">
      {sections.map((section, index) => {
        const isOpen = openIndex === index
        return (
          <div key={section.title}>
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start font-bold text-navy transition hover:bg-soft focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary active:bg-soft/70"
            >
              <span className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-soft text-sm text-primary">
                  {index + 1}
                </span>
                {section.title}
              </span>
              <Icon name="chevron" className={`h-5 w-5 shrink-0 transition ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <ul className="space-y-3 bg-surface/60 px-5 py-4">
                {section.lessons.map((lesson) => (
                  <li key={lesson} className="flex items-center gap-3 text-sm text-navy/80">
                    <Icon name="play" className="h-4 w-4 shrink-0 text-primary" />
                    {lesson}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default Curriculum
