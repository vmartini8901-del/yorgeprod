import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { AudioLines, Headphones, Menu, X } from 'lucide-react'
import { assetUrl } from '../assetUrl'

const navigation = [
  ['Beats', 'beats'],
  ['About', 'about'],
  ['Licenses', 'licenses'],
  ['Contact', 'contact'],
]

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <div className="shell header-inner">
        <a href="#top" className="wordmark" aria-label="yorgeprod home" onClick={() => setOpen(false)}>yorge<sup>®</sup></a>
        <nav id="main-navigation" className={open ? 'navigation navigation-open' : 'navigation'} aria-label="Main navigation">
          {navigation.map(([title, id]) => <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{title}</a>)}
        </nav>
        <a href="#contact" className="button button-outline header-cta">Let’s Work</a>
        <button type="button" className="icon-button menu-button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

export function Hero() {
  const reduceMotion = useReducedMotion()
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const delay = window.setTimeout(() => setLoading(false), reduceMotion ? 0 : 470)
    return () => window.clearTimeout(delay)
  }, [reduceMotion])

  return (
    <>
      <AnimatePresence>
        {loading && !reduceMotion && (
          <motion.div className="intro" aria-hidden="true" exit={{ opacity: 0 }} transition={{ duration: 0.24 }}>
            <motion.span className="wordmark chrome" animate={{ rotateY: [0, 360] }} transition={{ duration: 0.47, ease: 'easeInOut' }}>yorge<sup>®</sup></motion.span>
          </motion.div>
        )}
      </AnimatePresence>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true"><img src={assetUrl('/media/hero.webp')} alt="" fetchPriority="high" /></div>
        <div className="hero-scan" aria-hidden="true" />
        <div className="shell hero-inner">
          <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.23 }}>
            <div className="hero-brand"><span className="signal-dot" /><span className="hero-brand-name">yorgeprod</span><span className="hero-brand-divider" /><span>Independent Music Producer</span></div>
            <h1 id="hero-title"><span>SOUND</span><span className="outline-title">WITHOUT RULES<span className="accent">.</span></span></h1>
            <p className="hero-subtitle">Independent Sound. No Boundaries.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#beats"><Headphones size={18} /> Explore Beats</a>
              <a className="button button-outline" href="#contact">Contact Me</a>
            </div>
          </motion.div>
          <AudioLines className="hero-mark" size={32} strokeWidth={1.2} aria-hidden="true" />
        </div>
      </section>
      <div className="genre-strip" aria-label="Hip-Hop / New Jazz / Fast R&B">
        <div className="strip-inner" aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => <span key={index}>HIP-HOP <b>✳</b> NEW JAZZ <b>✳</b> FAST R&B <b>✳</b></span>)}
        </div>
      </div>
    </>
  )
}

export function About() {
  return (
    <section id="about" className="about section">
      <div className="shell about-grid">
        <div className="about-art" aria-hidden="true">
          <img src={assetUrl('/media/low-orbit.webp')} alt="" loading="lazy" decoding="async" />
          <span>yorge<sup>®</sup></span>
        </div>
        <div className="about-copy">
          <p className="eyebrow"><span className="signal-dot" /> ABOUT YORGEPROD</p>
          <h2>AFTER<br /><em>DARK.</em></h2>
          <p>I’m yorgeprod, an independent music producer working across Hip-Hop, New Jazz and Fast R&B.</p>
          <p>I build around unexpected melodies, hard-hitting drums and rhythms that push and pull. From off-kilter New Jazz to late-night R&B, I shape each beat around the artist and the space their voice needs.</p>
          <a className="button button-outline" href="#contact">Let’s collaborate</a>
        </div>
      </div>
    </section>
  )
}
