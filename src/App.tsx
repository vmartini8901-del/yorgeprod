import { useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import type WaveSurfer from 'wavesurfer.js'
import { assetUrl } from './assetUrl'
import { beats, type Beat } from './data/beats'
import { Catalog } from './components/Catalog'
import { Player } from './components/Player'
import { About, Header, Hero } from './components/Showcase'
import { Contact, Licensing, Purchase } from './components/Business'

export function App() {
  const wave = useRef<WaveSurfer>(null)
  const active = useRef<Beat | undefined>(beats[0])
  const loadId = useRef(0)
  const loading = useRef<Promise<void> | null>(null)
  const failedLoad = useRef(false)
  const [currentBeat, setCurrentBeat] = useState(beats[0])
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')
  const [purchaseBeat, setPurchaseBeat] = useState<Beat>()
  const [message, setMessage] = useState('')
  const [requestVersion, setRequestVersion] = useState(0)

  function loadBeat(player: WaveSurfer, beat: Beat) {
    const id = ++loadId.current
    failedLoad.current = false
    const media = player.getMediaElement()
    const source = new URL(assetUrl(beat.audio), document.baseURI).href
    // Set the shared source before playback so a click can start it directly.
    media.src = source
    media.load()
    let timeout = 0
    let onMediaError: () => void
    const interrupted = new Promise<never>((_, reject) => {
      onMediaError = () => reject(new Error('Audio could not be decoded'))
      media.addEventListener('error', onMediaError, { once: true })
      timeout = window.setTimeout(() => reject(new Error('Audio loading timed out')), 15000)
    })
    const pending = Promise.race([player.load(source), interrupted])
      .catch(reason => {
        if (id === loadId.current) failedLoad.current = true
        throw reason
      })
      .finally(() => {
        media.removeEventListener('error', onMediaError)
        window.clearTimeout(timeout)
        if (id === loadId.current) loading.current = null
      })
    loading.current = pending
    return pending
  }

  useEffect(() => {
    const player = wave.current
    if (player && active.current) {
      const pending = loadBeat(player, active.current)
      const id = loadId.current
      void pending.catch(() => {
        if (id === loadId.current) setError('Preview could not load. Press play to retry.')
      })
    }
    return () => { loadId.current++ }
  }, [])

  async function playBeat(beat?: Beat, force = false) {
    const player = wave.current
    if (!player || !beat) return
    const same = active.current?.id === beat.id
    if (same && !force && player.isPlaying()) {
      player.pause()
      return
    }
    const needsLoad = !same || failedLoad.current
    setError('')
    if (needsLoad) {
      player.pause()
      active.current = beat
      setCurrentBeat(beat)
    }
    const pending = needsLoad ? loadBeat(player, beat) : loading.current
    const id = loadId.current
    try {
      await Promise.all([player.play(), pending])
    } catch {
      if (id === loadId.current) setError('Preview could not play. Press play to retry.')
    }
  }

  function step(direction: number) {
    if (!beats.length) return
    const position = beats.findIndex(beat => beat.id === active.current?.id)
    const next = (position + direction + beats.length) % beats.length
    void playBeat(beats[next], true)
  }

  function inquire(text: string) {
    setPurchaseBeat(undefined)
    setMessage(text)
    setRequestVersion(previous => previous + 1)
    window.location.hash = 'contact'
    document.getElementById('contact')?.scrollIntoView()
  }

  return (
    <MotionConfig reducedMotion="user">
      <div id="top">
        <a className="skip-link" href="#beats">Skip to catalog</a>
        <Header />
        <main>
          <Hero />
          <Catalog activeId={currentBeat?.id} playing={playing} onPlay={playBeat} onBuy={setPurchaseBeat} />
          <About />
          <Licensing onSelect={license => inquire('I’d like to ask about the ' + license.name + '.')} />
          <Contact message={message} setMessage={setMessage} requestVersion={requestVersion} />
        </main>
        <footer className="footer"><div className="shell footer-inner"><a className="wordmark" href="#top" aria-label="Back to top">yorge<sup>®</sup></a><span>Independent Music Producer</span><a href="#top" className="back-top">Back to top</a></div></footer>
        <Player wave={wave} beat={currentBeat} playing={playing} setPlaying={setPlaying} toggle={() => void playBeat(active.current ?? beats[0])} step={step} error={error} />
        {purchaseBeat && <Purchase key={purchaseBeat.id} beat={purchaseBeat} onClose={() => setPurchaseBeat(undefined)} onInquire={inquire} />}
      </div>
    </MotionConfig>
  )
}
