import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Check, Copy, Instagram, MessageCircle, Send, X, Youtube, Cloud } from 'lucide-react'
import type { Beat } from '../data/beats'
import { contact, licensePreview, licenses, type License } from '../data/site'

const socialIcons: Record<string, typeof Send> = { Telegram: Send, Instagram, SoundCloud: Cloud, YouTube: Youtube }

export function Licensing({ onSelect }: { onSelect: (license: License) => void }) {
  return (
    <section id="licenses" className="licensing section">
      <div className="shell">
        <div className="section-heading">
          <div><p className="eyebrow"><span className="signal-dot" /> LICENSING</p><h2>MAKE IT <em>YOURS.</em></h2></div>
          {licensePreview && <p className="section-note">Sample prices and terms.</p>}
        </div>
        <div className="license-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {licenses.map(license => (
            <article className={'license-card' + (license.id === 'exclusive' ? ' license-exclusive' : '')} key={license.id}>
              <h3>{license.name}</h3>
              <strong>{license.price}</strong>
              <p>{license.description}</p>
              <ul>{license.terms.map(term => <li key={term}><Check size={14} />{term}</li>)}</ul>
              <button type="button" className="button button-outline" onClick={() => onSelect(license)}>Inquire</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Purchase({ beat, onClose, onInquire }: { beat: Beat; onClose: () => void; onInquire: (message: string) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState(licenses[0])

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => { element?.close() }
  }, [])

  return (
    <dialog ref={dialog} className="purchase" aria-labelledby="purchase-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="purchase-inner">
        <div className="purchase-heading">
          <div><p className="eyebrow">{beat.demo ? 'DEMO LICENSE PREVIEW' : 'BEAT LICENSING'}</p><h2 id="purchase-title">{beat.title}</h2></div>
          <button type="button" aria-label="Close license dialog" className="icon-button" onClick={onClose}><X size={25} /></button>
        </div>
        {beat.demo && <p>This beat is a portfolio demo. Explore the sample licenses or inquire about a custom beat.</p>}
        <fieldset className="purchase-options">
          <legend>Choose a license</legend>
          {licenses.map(license => (
            <label key={license.id}>
              <input type="radio" name="license" checked={selected.id === license.id} onChange={() => setSelected(license)} />
              <span>{license.name}</span><strong>{license.price}</strong>
            </label>
          ))}
        </fieldset>
        <p className="purchase-terms">{selected.terms.join(' · ')}</p>
        {!beat.demo && beat.checkoutUrl && selected.id !== 'exclusive' ?
          <a className="button button-primary" href={beat.checkoutUrl}>Continue to checkout</a> :
          <button type="button" className="button button-primary" onClick={() => onInquire(beat.demo ? 'I’m interested in a custom beat in the style of the ' + beat.title + ' demo. I’d like to discuss the ' + selected.name + ' terms.' : 'I’d like to ask about the ' + selected.name + ' for ' + beat.title + '.')}>Request a {beat.demo ? 'custom beat' : 'license'}</button>
        }
      </div>
    </dialog>
  )
}

type ContactProps = {
  message: string
  setMessage: (message: string) => void
  requestVersion: number
}

export function Contact({ message, setMessage, requestVersion }: ContactProps) {
  const [draft, setDraft] = useState('')
  const [feedback, setFeedback] = useState('')
  const messageInput = useRef<HTMLTextAreaElement>(null)
  useEffect(() => {
    if (!requestVersion) return
    setDraft('')
    setFeedback('')
    messageInput.current?.focus({ preventScroll: true })
  }, [requestVersion])

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setDraft('Name: ' + String(data.get('name')).trim() + '\nEmail: ' + String(data.get('email')).trim() + '\n\n' + message.trim())
    setFeedback('Draft ready. Open it in Telegram to send.')
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft)
      setFeedback('Draft copied.')
    } catch {
      setFeedback('Select the draft below to copy it.')
    }
  }

  return (
    <section id="contact" className="contact section">
      <div className="shell contact-grid">
        <div>
          <p className="eyebrow"><span className="signal-dot" /> CONTACT</p>
          <h2>LET’S <em>WORK.</em></h2>
          <p className="contact-intro">Tell me what you’re making. Open to collaborations, custom production and exclusive beat requests.</p>
          <button type="button" className="button button-primary" onClick={() => { setMessage('I’d like to commission an exclusive beat. Here’s what I have in mind: '); setDraft(''); setFeedback(''); messageInput.current?.focus() }}><MessageCircle size={16} /> Order Exclusive Beat</button>
          <ul className="socials">
            {contact.socials.map(({ name, url }) => {
              const Icon = socialIcons[name] ?? MessageCircle
              return <li key={name}><a href={url} target="_blank" rel="noreferrer"><Icon size={15} />{name}</a></li>
            })}
          </ul>
        </div>
        <form className="contact-form" onSubmit={prepareMessage}>
          <h3>Collaboration inquiry</h3>
          <div className="form-row">
            <label>Name<input name="name" autoComplete="name" placeholder="Your name" required maxLength={100} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={200} /></label>
          </div>
          <label>Project details<textarea ref={messageInput} name="message" value={message} onChange={event => setMessage(event.target.value)} placeholder="Tell me about the project, references and timing." rows={4} required maxLength={1800} /></label>
          <button className="button button-outline" type="submit"><Send size={16} /> Prepare Message</button>
          {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          {draft && <div className="draft">
            <div className="draft-actions">
              <a className="button button-primary" href={contact.telegram + '?text=' + encodeURIComponent(draft)} target="_blank" rel="noreferrer">Open in Telegram</a>
              <button type="button" className="button button-outline" onClick={copyDraft}><Copy size={15} /> Copy</button>
              {contact.email && <a className="button button-outline" href={'mailto:' + contact.email + '?subject=Collaboration%20inquiry&body=' + encodeURIComponent(draft)}>Open email</a>}
            </div>
            <pre>{draft}</pre>
          </div>}
        </form>
      </div>
    </section>
  )
}
