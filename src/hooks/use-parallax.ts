import { useEffect, useRef } from "react"

/**
 * Applies vertical GPU-accelerated parallax directly to a DOM node on scroll
 * without triggering React re-renders. Respects prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement>(
  computeOffset: (scrollY: number) => number
) {
  const ref = useRef<T | null>(null)
  const computeRef = useRef(computeOffset)
  computeRef.current = computeOffset

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    let raf = 0
    let queued = false

    const apply = () => {
      raf = 0
      queued = false
      if (mq.matches) {
        node.style.transform = "translate3d(0, 0, 0)"
        return
      }
      const y = computeRef.current(window.scrollY)
      node.style.transform = `translate3d(0, ${y}px, 0)`
    }

    const onScroll = () => {
      if (queued) return
      queued = true
      raf = window.requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener("scroll", onScroll, { passive: true })
    mq.addEventListener("change", apply)

    return () => {
      window.removeEventListener("scroll", onScroll)
      mq.removeEventListener("change", apply)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}
