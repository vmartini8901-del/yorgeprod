import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Pause, Play, Search, ShoppingBag, X } from 'lucide-react'
import { beats, genres, type Beat } from '../data/beats'
import { assetUrl } from '../assetUrl'

type Props = {
  activeId?: string
  playing: boolean
  onPlay: (beat: Beat) => void
  onBuy: (beat: Beat) => void
}

export function Catalog({ activeId, playing, onPlay, onBuy }: Props) {
  const reduceMotion = useReducedMotion()
  const [genre, setGenre] = useState('All Beats')
  const [query, setQuery] = useState('')
  const results = beats.filter(beat => (
    (genre === 'All Beats' || beat.genre === genre) &&
    beat.title.toLocaleLowerCase('en').includes(query.trim().toLocaleLowerCase('en'))
  ))

  function reset() {
    setQuery('')
    setGenre('All Beats')
  }

  return (
    <section id="beats" className="catalog section">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="signal-dot" /> THE CATALOG</p>
            <h2>BEAT <em>ARCHIVE</em></h2>
          </div>
          {beats.some(beat => beat.demo) && <p className="section-note"><span className="demo-pill">DEMO</span> Audio and covers created for this demo.</p>}
        </div>
        <div className="catalog-tools">
          <div className="filters" role="group" aria-label="Filter by genre">
            {['All Beats', ...genres].map(item => (
              <button key={item} type="button" aria-pressed={genre === item} onClick={() => setGenre(item)}>{item}</button>
            ))}
          </div>
          <label className="search">
            <Search size={17} aria-hidden="true" />
            <input type="search" placeholder="Search beats..." aria-label="Search beats by title" value={query} onChange={event => setQuery(event.target.value)} />
            {query && <button type="button" className="icon-button" aria-label="Clear search" onClick={() => setQuery('')}><X size={16} /></button>}
          </label>
        </div>
        <p className="sr-only" role="status">{results.length} {results.length === 1 ? 'beat' : 'beats'} found</p>
        {results.length ? (
          <div className="beat-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((beat, index) => {
              const current = activeId === beat.id && playing
              return (
                <motion.article key={beat.id} className={'beat-card' + (current ? ' is-playing' : '')} initial={reduceMotion ? false : { opacity: 0.7, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.35, delay: (index % 3) * 0.055 }}>
                  <div className="cover">
                    <img decoding="async" loading="lazy" src={assetUrl(beat.cover)} alt="" />
                    {beat.demo && <span className="demo-pill cover-demo">DEMO</span>}
                    <button type="button" className="cover-play icon-button" aria-label={(current ? 'Pause ' : 'Play ') + beat.title} onClick={() => onPlay(beat)}>
                      {current ? <Pause fill="currentColor" size={21} /> : <Play fill="currentColor" size={21} />}
                    </button>
                  </div>
                  <div className="beat-info">
                    <div><p className="beat-genre">{beat.genre}</p><h3>{beat.title}</h3><p className="beat-meta">{beat.bpm} BPM <span>·</span> {beat.key}</p></div>
                    <button type="button" className="button buy-button" aria-label={'Buy Beat: ' + beat.title} onClick={() => onBuy(beat)}><ShoppingBag size={15} /> Buy Beat</button>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : <div className="empty-state"><p>No beats match your search.</p><button className="button button-outline" onClick={reset}>Reset filters</button></div>}
      </div>
    </section>
  )
}
