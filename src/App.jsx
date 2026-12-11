import { useEffect, useRef, useState } from 'react'
import Hero from './components/Hero'
import Work from './components/Work'
import Certificates from './components/Certificates'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Lightbox from './components/Lightbox'
import DotNav from './components/DotNav'
import { projects } from './data/projects'
import { site } from './data/site'

export default function App() {
  const [openIndex, setOpenIndex] = useState(-1)
  const [showRail, setShowRail] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const lastTrigger = useRef(null)

  useEffect(() => {
    const onScroll = () => setShowRail(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const open = (index, trigger) => {
    lastTrigger.current = trigger || null
    setOpenIndex(index)
  }
  const close = () => {
    setOpenIndex(-1)
    lastTrigger.current?.focus?.()
  }

  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>

      <div className={`rail ${showRail ? 'is-on' : ''}`}>
        <span className="rail-name">{site.name}</span>
        <button
          type="button"
          className="rail-toggle"
          aria-expanded={menuOpen}
          aria-controls="rail-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <div id="rail-menu" className={`rail-menu ${menuOpen ? 'is-open' : ''}`}>
          <nav className="rail-links" aria-label="Sections">
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#certificates" onClick={() => setMenuOpen(false)}>Certificates</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
          <a className="rail-cta" href={site.resume} download onClick={() => setMenuOpen(false)}>
            Résumé
          </a>
        </div>
      </div>

      <Hero />

      <main>
        <Work onOpen={open} />
        <Certificates />
        <Skills />
        <Contact />
      </main>

      <footer className="footer">
        <span>{site.name}</span>
        <span>Built with React · 2026</span>
      </footer>

      <DotNav />

      <Lightbox
        projects={projects}
        index={openIndex}
        onClose={close}
        onIndex={(next) => setOpenIndex(next)}
      />
    </>
  )
}
