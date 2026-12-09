import { contacts, telHref } from '../data'
import { callPopupId, closeDialog as close } from '../callPopup'

export function CallPopup() {
  return (
    <dialog
      id={callPopupId}
      className="callpop"
      aria-labelledby="callpop-title"
      onClick={(e) => e.target === e.currentTarget && close(e.currentTarget)}
      onCancel={(e) => {
        e.preventDefault()
        close(e.currentTarget)
      }}
    >
      <div className="callpop__inner">
        <button className="callpop__close" aria-label="Close" onClick={(e) => close(e.currentTarget.closest('dialog')!)}>
          <span aria-hidden="true">×</span>
        </button>
        <h2 id="callpop-title" className="callpop__title">
          24/7 Emergency filling contact numbers
        </h2>
        <ul className="callpop__list">
          {contacts.map((c) => (
            <li key={c.name}>
              <a href={telHref(c.phone)}>
                {c.phone} - {c.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  )
}
