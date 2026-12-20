import { useEffect } from 'react'
import Icon from './Icon'

function Modal({ open, onClose, title, children }) {
  // الإغلاق بمفتاح Escape ومنع تمرير الصفحة خلف النافذة
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl motion-safe:animate-rise"
      >
        <button
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute end-4 top-4 grid h-9 w-9 place-items-center rounded-full text-navy/60 transition hover:bg-soft hover:text-navy focus-visible:outline-2 focus-visible:outline-primary active:scale-90"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
        <h2 id="modal-title" className="pe-8 text-xl font-extrabold text-navy">
          {title}
        </h2>
        {children}
      </div>
    </div>
  )
}

export default Modal
