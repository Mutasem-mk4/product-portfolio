'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState('Copy email')

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied')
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
    }
    window.setTimeout(() => setLabel('Copy email'), 2000)
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="min-h-11 border border-border px-4 text-sm text-foreground hover:border-[#E0A44A]"
      aria-live="polite"
    >
      {label}
    </button>
  )
}
