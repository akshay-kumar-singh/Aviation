import { useEffect, useRef, useState } from 'react'

// Reports once, the first time the element is `amount` visible.
export function useInView(amount = 0.35) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (seen || !ref.current) return
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: amount })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen, amount])

  return [ref, seen]
}

export const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
