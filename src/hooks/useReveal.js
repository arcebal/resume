import { useEffect, useRef } from 'react'

// Adds .is-in to every [data-reveal] element in the container once it scrolls into view.
export default function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const nodes = ref.current?.querySelectorAll('[data-reveal]') ?? []
    if (!nodes.length) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 },
    )
    nodes.forEach((node) => io.observe(node))
    return () => io.disconnect()
  }, [])

  return ref
}
