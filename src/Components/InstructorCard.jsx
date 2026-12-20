import Avatar from './Avatar'

function InstructorCard({ instructor }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-white p-6 ring-1 ring-navy/10 sm:flex-row">
      <Avatar name={instructor.name} className="h-20 w-20 text-2xl" />
      <div>
        <h3 className="text-lg font-bold text-navy">{instructor.name}</h3>
        <p className="text-sm font-bold text-primary">{instructor.title}</p>
        <p className="mt-3 text-sm leading-relaxed text-navy/70">{instructor.bio}</p>
        <p className="mt-3 rounded-xl bg-soft px-4 py-3 text-sm font-bold text-navy">{instructor.experience}</p>
      </div>
    </div>
  )
}

export default InstructorCard
