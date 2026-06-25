import { useEffect, useRef, useState, type ReactNode } from 'react'

interface InViewProps {
  children: ReactNode
  className?: string
  threshold?: number
  rootMargin?: string
}

/**
 * Renders its children only once it scrolls into view. Used to gate animated
 * text components (SplitText, TextType) so their animations start when the
 * section enters the viewport — not on initial page mount.
 */
export default function InView({ children, className = '', threshold = 0.25, rootMargin = '0px' }: InViewProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return (
    <div ref={ref} className={className}>
      {shown ? children : null}
    </div>
  )
}
