import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Calls fn(0..1) as ref scrolls between start and end. Never runs under reduced motion, so CSS defaults must be the finished state.
export function useScrub(ref, fn, start = 'top bottom', end = 'bottom top') {
  useEffect(() => {
    if (reduceMotion) return
    const st = ScrollTrigger.create({ trigger: ref.current, start, end, onUpdate: s => fn(s.progress), onRefresh: s => fn(s.progress) })
    return () => st.kill()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps
}
