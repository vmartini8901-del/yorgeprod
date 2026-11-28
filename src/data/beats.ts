export const genres = ['Hip-Hop', 'New Jazz', 'Fast R&B'] as const
export type Genre = typeof genres[number]

export type Beat = {
  id: string
  title: string
  genre: Genre
  bpm: number
  key: string
  cover: string
  audio: string
  demo?: boolean
  checkoutUrl?: string
}

const demoBeats = [
  { id: 'night-shift', title: 'Night Shift', genre: 'New Jazz', bpm: 152, key: 'F♯ minor' },
  { id: 'acid-angel', title: 'Acid Angel', genre: 'Hip-Hop', bpm: 142, key: 'C minor' },
  { id: 'afterimage', title: 'Afterimage', genre: 'Fast R&B', bpm: 168, key: 'B minor' },
  { id: 'redline', title: 'Redline', genre: 'Hip-Hop', bpm: 136, key: 'D minor' },
  { id: 'low-orbit', title: 'Low Orbit', genre: 'New Jazz', bpm: 158, key: 'A minor' },
  { id: 'soft-crash', title: 'Soft Crash', genre: 'Fast R&B', bpm: 174, key: 'G♯ minor' },
] satisfies Pick<Beat, 'id' | 'title' | 'genre' | 'bpm' | 'key'>[]

export const beats: Beat[] = [
  ...demoBeats.map(beat => ({
    ...beat,
    cover: '/media/' + beat.id + '.webp',
    audio: '/audio/' + beat.id + '.mp3',
    demo: true,
  })),
]
