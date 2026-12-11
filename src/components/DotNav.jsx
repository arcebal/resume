import { useEffect, useState } from 'react'

const items = [
  { id: 'work', label: 'Work' },
  { id: 'certificates', label: 'Papers' },
  { id: 'skills', label: 'Tools' },
  { id: 'contact', label: 'Write' },
]

export default function DotNav() {
  const [active, setActive] = useState('work')
  const [on, setOn] = useState(false)

  useEffect(() => {
    const onScroll = () => setOn(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <nav className={`dotnav ${on ? 'is-on' : ''}`} aria-label="Section jumps">
      {items.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={active === id ? 'is-active' : ''}
          aria-label={label}
          title={label}
        >
          <span className="dotnav-dot" />
          <span className="dotnav-label">{label}</span>
        </a>
      ))}
    </nav>
  )
}
