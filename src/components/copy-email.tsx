'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState('Copy email')
  const [status, setStatus] = useState('')

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied')
      setStatus('Email copied')
    } catch {
      const field = document.createElement('textarea')
      field.value = email
      field.setAttribute('readonly', '')
      field.style.position = 'fixed'
      field.style.left = '-9999px'
      document.body.appendChild(field)
      field.select()
      const ok = document.execCommand('copy')
      field.remove()
      setLabel(ok ? 'Copied' : 'Could not copy')
      setStatus(ok ? 'Email copied' : 'Could not copy the email')
    }
    window.setTimeout(() => {
      setLabel('Copy email')
      setStatus('')
    }, 2000)
  }

  return (
    <>
      <button type="button" onClick={onCopy} className="btn btn-ghost">
        {label}
      </button>
      {/* Read out by screen readers; the button text is only visual. */}
      <span role="status" className="sr-only">
        {status}
      </span>
    </>
  )
}
