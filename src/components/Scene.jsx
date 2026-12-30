import { useEffect, useRef } from 'react'

// three.js loads after the text is on screen; without WebGL the hero shows a still of the paper instead.
export default function Scene() {
  const ref = useRef(null)
  useEffect(() => {
    let stop, off = false
    Promise.all([import('../lib/stage'), document.fonts.load('700 76px "Funnel Display"').catch(() => {})])
      .then(([m]) => { if (!off) stop = m.mount(ref.current) })
      .catch(() => document.documentElement.classList.add('no-gl'))
    return () => { off = true; stop?.() }
  }, [])
  return <canvas ref={ref} className="scene" aria-hidden="true" />
}
