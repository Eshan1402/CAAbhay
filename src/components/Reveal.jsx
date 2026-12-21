import { useEffect, useRef, useState } from 'react'

// Fade-up-with-blur entry once in view; `i` staggers siblings.
export default function Reveal({ as: Tag = 'div', i = 0, className = '', style, children, ...rest }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal${inView ? ' is-in' : ''} ${className}`.trim()} style={{ '--i': i, ...style }} {...rest}>{children}</Tag>
}
