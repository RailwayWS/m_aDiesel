import type { MouseEvent } from 'react'

// Every call button opens the list of 24/7 numbers (components/CallPopup) instead of dialling one line.
// If the dialog isn't on the page, the button's tel: link still works as normal.
export const callPopupId = 'call-popup'

export function openCallPopup(e: MouseEvent) {
  const dialog = document.getElementById(callPopupId) as HTMLDialogElement | null
  if (!dialog) return
  e.preventDefault()
  dialog.showModal()
}

// Let the exit animation finish before a dialog leaves the top layer. Shared by the call and quote pop-ups.
export async function closeDialog(dialog: HTMLDialogElement) {
  if (dialog.dataset.closing) return
  dialog.dataset.closing = 'true'
  await Promise.allSettled(dialog.getAnimations().map((a) => a.finished))
  dialog.close()
  delete dialog.dataset.closing
}
