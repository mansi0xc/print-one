import { useEffect, useRef } from 'react'
import GlassSurface from './GlassSurface'

/**
 * A fluid-glass lens that follows the cursor inside the Hero. It distorts the
 * video background behind it (the GlassSurface SVG displacement filter) while
 * sitting below the Hero's text/nav (z-5), so content stays crisp and clicks
 * pass straight through (pointer-events: none on the whole layer).
 */
export default function HeroCursorGlass() {
  const wrapRef = useRef<HTMLDivElement>(null)
  const moverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = wrapRef.current?.parentElement
    const mover = moverRef.current
    if (!host || !mover) return

    let raf = 0
    let x = 0
    let y = 0
    const apply = () => {
      raf = 0
      mover.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
    }
    const onMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect()
      x = e.clientX - rect.left
      y = e.clientY - rect.top
      mover.style.opacity = '1'
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onLeave = () => {
      mover.style.opacity = '0'
    }

    host.addEventListener('mousemove', onMove)
    host.addEventListener('mouseleave', onLeave)
    return () => {
      host.removeEventListener('mousemove', onMove)
      host.removeEventListener('mouseleave', onLeave)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrapRef} className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
      <div
        ref={moverRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-300 ease-out"
      >
        <GlassSurface
          width={180}
          height={180}
          borderRadius={90}
          backgroundOpacity={0.04}
          brightness={62}
          blur={9}
          displace={1.5}
          distortionScale={-170}
          className="shadow-[0_0_28px_rgba(111,255,0,0.18)]"
        >
          {null}
        </GlassSurface>
      </div>
    </div>
  )
}
