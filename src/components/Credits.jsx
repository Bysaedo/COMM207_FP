import { useEffect, useRef } from 'react'
import { author, credits } from '../data/slides'

export default function Credits({ open, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog ref={ref} className="credits" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="credits__inner">
        <h2 className="credits__title">Photo credits</h2>
        <ol className="credits__list">
          {credits.map((c) => (
            <li key={c.year}>
              <span className="credits__year">{c.year}</span>
              <p>
                {c.who} <em>{c.title}</em> {c.rest}{' '}
                <a href={c.url} target="_blank" rel="noreferrer">
                  Source
                </a>
              </p>
              <p className="credits__note">{c.note}</p>
            </li>
          ))}
        </ol>
        <p className="credits__note">
          Photos were turned black and white and the blood was added in code.
          {author && <> &copy; 2026 {author}.</>}
        </p>
        <button type="button" className="btn btn--ghost" onClick={onClose}>
          Close
        </button>
      </div>
    </dialog>
  )
}
