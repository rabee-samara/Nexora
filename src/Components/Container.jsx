function Container({ children, className = '' }) {
  return <div className={`mx-auto max-w-6xl px-6 py-10 ${className}`}>{children}</div>
}

export default Container
