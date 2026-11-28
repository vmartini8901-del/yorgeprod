import { useEffect, useRef, useState } from 'react'
import { AudioLines, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react'
import WaveSurfer from 'wavesurfer.js'
import type { Beat } from '../data/beats'
import { assetUrl } from '../assetUrl'

type Props = {
  wave: React.RefObject<WaveSurfer | null>
  beat?: Beat
  playing: boolean
  setPlaying: (active: boolean) => void
  toggle: () => void
  step: (direction: number) => void
  error: string
}

function formatTime(value: number) {
  const seconds = Math.floor(value)
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
}

export function Player({ wave, beat, playing, setPlaying, toggle, step, error }: Props) {
  const container = useRef<HTMLDivElement>(null)
  const previousVolume = useRef(0.7)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)

  useEffect(() => {
    if (!container.current) return
    const instance = WaveSurfer.create({
      container: container.current,
      height: 30,
      waveColor: '#797d76',
      progressColor: '#b4ff39',
      cursorColor: '#e1ffb6',
      cursorWidth: 1,
      barWidth: 2,
      barGap: 2,
      barRadius: 0,
      normalize: true,
      dragToSeek: true,
    })
    wave.current = instance
    instance.setVolume(0.7)
    const subscriptions = [
      instance.on('load', () => { setTime(0); setDuration(0) }),
      instance.on('ready', setDuration),
      instance.on('timeupdate', setTime),
      instance.on('play', () => setPlaying(true)),
      instance.on('pause', () => setPlaying(false)),
      instance.on('finish', () => setPlaying(false)),
    ]
    return () => {
      subscriptions.forEach(unsubscribe => unsubscribe())
      wave.current = null
      instance.destroy()
    }
  }, [wave, setPlaying])

  function changeVolume(value: number) {
    wave.current?.setVolume(value)
    setVolume(value)
  }

  function toggleMute() {
    if (volume > 0) {
      previousVolume.current = volume
      changeVolume(0)
    } else {
      changeVolume(previousVolume.current)
    }
  }

  return (
    <aside className="player" aria-label="Beat player">
      <div className="shell player-inner">
        <div className="player-track">
          <div className="player-cover">{beat ? <img src={assetUrl(beat.cover)} alt="" /> : <AudioLines size={23} />}</div>
          <div className="player-track-text"><strong>{beat?.title ?? 'Select a beat'}</strong><span>{beat ? beat.genre + (beat.demo ? ' / DEMO' : '') : 'BEAT PLAYER'}</span></div>
        </div>
        <div className="transport">
          <button type="button" className="icon-button" aria-label="Previous beat" onClick={() => step(-1)}><SkipBack size={18} fill="currentColor" /></button>
          <button type="button" className="player-play icon-button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>{playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button>
          <button type="button" className="icon-button" aria-label="Next beat" onClick={() => step(1)}><SkipForward size={18} fill="currentColor" /></button>
        </div>
        <div className="timeline">
          <span className="time">{formatTime(time)}</span>
          <div className="wave-area">
            {(!duration || error) && <div className="wave-idle" aria-hidden="true">{Array.from({ length: 100 }, (_, index) => <i key={index} style={{ height: (4 + ((index * 17 + index * index * 3) % 20)) + 'px' }} />)}</div>}
            <div ref={container} className="wave" aria-hidden="true" />
            <input className="seek-keyboard" type="range" min={0} max={duration || 1} step={0.1} value={Math.min(time, duration)} disabled={!duration} aria-label="Seek through track" aria-valuetext={formatTime(time) + ' of ' + formatTime(duration)} onChange={event => wave.current?.setTime(Number(event.target.value))} />
          </div>
          <span className="time">{formatTime(duration)}</span>
        </div>
        <div className="volume">
          <button type="button" className="icon-button" aria-label={volume > 0 ? 'Mute' : 'Unmute'} onClick={toggleMute}>{volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}</button>
          <input type="range" min={0} max={1} step={0.01} value={volume} aria-label="Volume" onChange={event => changeVolume(Number(event.target.value))} />
        </div>
      </div>
      {error && <p className="player-error" role="alert">{error}</p>}
    </aside>
  )
}
