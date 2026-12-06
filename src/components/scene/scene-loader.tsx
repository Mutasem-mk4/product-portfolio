'use client'

import dynamic from 'next/dynamic'

// three.js only runs in the browser, and it is the heaviest code on the
// page, so it loads in its own chunk after the text is on screen.
const SignalScene = dynamic(() => import('./signal-scene'), { ssr: false })

export function SceneLoader() {
  return <SignalScene />
}
