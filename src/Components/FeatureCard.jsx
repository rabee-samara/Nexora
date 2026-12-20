import Icon from './Icon'

function FeatureCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl bg-white p-6 ring-1 ring-navy/10 transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-soft text-primary">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <h3 className="mt-5 text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-navy/70">{text}</p>
    </div>
  )
}

export default FeatureCard
