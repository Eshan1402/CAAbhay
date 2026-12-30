import { useRef } from 'react'
import { useScrub } from '../lib/motion'

// Opens like a folded page, hinged at the top, as it enters the screen.
export default function Unfold({ as: Tag = 'div', className = '', children }) {
  const ref = useRef(null)
  useScrub(ref, p => ref.current.style.setProperty('--open', p.toFixed(3)), 'top 100%', 'top 62%')
  return <Tag ref={ref} className={`unfold ${className}`}>{children}</Tag>
}
