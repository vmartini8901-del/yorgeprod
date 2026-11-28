export const licensePreview = true

export const licenses = [
  { id: 'mp3', name: 'MP3 Lease', price: '$25', description: 'A starting point for independent releases.', terms: ['Untagged MP3', 'Non-exclusive use', 'Up to 50,000 streams'] },
  { id: 'wav', name: 'WAV Lease', price: '$50', description: 'Lossless audio for your next release.', terms: ['Untagged MP3 + WAV', 'Non-exclusive use', 'Up to 150,000 streams'] },
  { id: 'trackout', name: 'Trackout Lease', price: '$100', description: 'Individual stems for full mix control.', terms: ['MP3, WAV + trackout stems', 'Non-exclusive use', 'Up to 500,000 streams'] },
  { id: 'exclusive', name: 'Exclusive', price: 'On request', description: 'One-of-one production for your project.', terms: ['MP3, WAV + trackout stems', 'Exclusive rights by agreement', 'Custom terms'] },
]
export type License = typeof licenses[number]

const telegram = 'https://t.me/yorgeprod'

export const contact = {
  telegram,
  email: '',
  socials: [
    { name: 'Telegram', url: telegram },
    { name: 'Instagram', url: 'https://www.instagram.com/yorgeprod/' },
    { name: 'SoundCloud', url: 'https://soundcloud.com/yorgeprod' },
    { name: 'YouTube', url: 'https://www.youtube.com/@yorgeprod' },
  ],
}
