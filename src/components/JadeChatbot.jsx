import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Mic, Send, Volume2, VolumeX, X } from 'lucide-react'
import jadeLogo from '../assets/icons/jade-logo.svg'
import { quickPrompts } from '../data/jadeKnowledge'
import useJade from '../hooks/useJade'
import useSpeech from '../hooks/useSpeech'
import useSectionNav from '../hooks/useSectionNav'

const GREETING =
  'Hi, I am JADE, Yogaselvam\'s portfolio assistant. Ask me about his projects, skills, freelance work or how to contact him. You can type or tap the mic.'

function inline(line) {
  return line.split(/(\*\*[^*]+\*\*|https?:\/\/\S+)/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (/^https?:/.test(part)) return <a key={i} href={part} target="_blank" rel="noreferrer">{part}</a>
    return part
  })
}

function Rich({ text }) {
  return text.split('\n').map((line, i) => (line === '' ? <span className="gap" key={i} /> : <p key={i}>{inline(line)}</p>))
}

export default function JadeChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [voiceOn, setVoiceOn] = useState(() => {
    try { return localStorage.getItem('jade-voice') !== 'off' } catch { return true }
  })
  const { messages, typing, ask, greet } = useJade()
  const goTo = useSectionNav()
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const voiceRef = useRef(voiceOn)
  voiceRef.current = voiceOn

  const sendRef = useRef(() => {})
  const speech = useSpeech({ onResult: (t) => sendRef.current(t) })
  sendRef.current = async (q) => {
    const msg = await ask(q)
    if (msg && voiceRef.current) speech.speak(msg.text)
  }

  const toggleVoice = () => {
    setVoiceOn((v) => {
      const nv = !v
      try { localStorage.setItem('jade-voice', nv ? 'on' : 'off') } catch { /* ignore */ }
      if (!nv) speech.stopSpeaking()
      return nv
    })
  }

  const openPanel = () => {
    setOpen(true)
    greet(GREETING)
  }

  const closePanel = () => {
    speech.stopSpeaking()
    speech.stopListening()
    setOpen(false)
  }

  // read the greeting aloud the first time the panel opens
  const greeted = useRef(false)
  useEffect(() => {
    if (open && !greeted.current && voiceOn) {
      greeted.current = true
      speech.speak(GREETING)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, typing, open])

  useEffect(() => {
    if (open && inputRef.current && window.matchMedia('(pointer: fine)').matches) inputRef.current.focus()
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => { if (e.key === 'Escape') closePanel() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const submit = (e) => {
    e.preventDefault()
    const q = input.trim()
    if (!q || typing) return
    setInput('')
    sendRef.current(q)
  }

  const chipClick = (q) => { if (!typing) sendRef.current(q) }

  const lastJadeId = [...messages].reverse().find((m) => m.from === 'jade')?.id

  const renderAction = (a, i) => {
    if (a.href) {
      return <a key={i} className="jade-action" href={a.href} download={a.download ? 'Yogaselvam_R_Resume.pdf' : undefined} target={a.download || a.href.startsWith('mailto') || a.href.startsWith('tel') ? undefined : '_blank'} rel="noreferrer">{a.label}</a>
    }
    if (a.to) return <Link key={i} className="jade-action" to={a.to} onClick={closePanel}>{a.label}</Link>
    return <button key={i} type="button" className="jade-action" onClick={() => { closePanel(); goTo(a.hash) }}>{a.label}</button>
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            className="jade-panel"
            role="dialog"
            aria-label="JADE chat assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
          >
            <header className="jade-head">
              <img src={jadeLogo} alt="" width="38" height="38" />
              <div className="jade-title">
                <strong>JADE</strong>
                <span>{speech.speaking ? 'Speaking...' : speech.listening ? 'Listening...' : 'Portfolio assistant'}</span>
              </div>
              {speech.speaking && <span className="jade-wave" aria-hidden="true"><i /><i /><i /><i /></span>}
              {speech.canSpeak && (
                <button type="button" className="jade-icon-btn" onClick={toggleVoice} aria-pressed={voiceOn} aria-label={voiceOn ? 'Turn voice off' : 'Turn voice on'}>
                  {voiceOn ? <Volume2 size={19} /> : <VolumeX size={19} />}
                </button>
              )}
              <button type="button" className="jade-icon-btn" onClick={closePanel} aria-label="Close chat"><X size={20} /></button>
            </header>

            <div className="jade-list" ref={listRef} aria-live="polite">
              {messages.map((m) => (
                <div key={m.id} className={`jade-msg ${m.from}`}>
                  <div className="jade-bubble">
                    <Rich text={m.text} />
                    {m.actions && m.actions.length > 0 && (
                      <div className="jade-actions">{m.actions.map(renderAction)}</div>
                    )}
                  </div>
                  {m.from === 'jade' && m.id === lastJadeId && !typing && (
                    <div className="jade-chips">
                      {(m.chips || (messages.length === 1 ? quickPrompts : [])).map((c) => (
                        <button key={c} type="button" onClick={() => chipClick(c)}>{c}</button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {typing && (
                <div className="jade-msg jade">
                  <div className="jade-bubble jade-typing" aria-label="JADE is typing"><i /><i /><i /></div>
                </div>
              )}
            </div>

            <form className="jade-form" onSubmit={submit}>
              <input
                ref={inputRef}
                value={speech.listening ? speech.interim : input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={speech.listening ? 'Listening...' : 'Ask about projects, skills, freelance...'}
                aria-label="Message JADE"
                readOnly={speech.listening}
              />
              {speech.canListen && (
                <button
                  type="button"
                  className={`jade-mic${speech.listening ? ' is-live' : ''}`}
                  onClick={speech.listening ? speech.stopListening : speech.startListening}
                  aria-label={speech.listening ? 'Stop listening' : 'Speak your question'}
                >
                  <Mic size={19} />
                </button>
              )}
              <button type="submit" className="jade-send" disabled={!input.trim() || typing} aria-label="Send message">
                <Send size={18} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {!open && (
        <motion.button
          type="button"
          className="jade-fab"
          onClick={openPanel}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 1.2 }}
          aria-label="Chat with JADE"
        >
          <img src={jadeLogo} alt="" width="40" height="40" />
          <span className="jade-fab-label">Ask JADE</span>
        </motion.button>
      )}
    </>
  )
}
