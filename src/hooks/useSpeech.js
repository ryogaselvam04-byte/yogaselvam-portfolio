import { useCallback, useEffect, useRef, useState } from 'react'

const FEMALE_HINTS = /(heera|veena|priya|zira|samantha|jenny|aria|hazel|susan|karen|moira|tessa|fiona|victoria|female|google uk english female|google us english|microsoft.*(natural|online))/i
const MALE_HINTS = /(\bmale\b|david|mark|george|james|ravi|rishi|daniel|alex|fred|guy)/i

function pickFemaleVoice(voices) {
  if (!voices.length) return null
  const en = voices.filter((v) => /^en/i.test(v.lang))
  const pool = en.length ? en : voices
  const notMale = pool.filter((v) => !MALE_HINTS.test(v.name))
  const indian = notMale.find((v) => /en-IN/i.test(v.lang) && FEMALE_HINTS.test(v.name))
  return (
    indian ||
    notMale.find((v) => FEMALE_HINTS.test(v.name)) ||
    notMale.find((v) => /en-IN/i.test(v.lang)) ||
    notMale[0] ||
    pool[0]
  )
}

const cleanForSpeech = (text) =>
  text
    .replace(/\*\*/g, '')
    .replace(/https?:\/\/\S+/g, 'the link below')
    .replace(/[•]/g, '')
    .replace(/\n+/g, '. ')
    .replace(/\s+/g, ' ')
    .trim()

// Text-to-speech with a female voice + speech-to-text for the mic button.
export default function useSpeech({ onResult } = {}) {
  const synthOk = typeof window !== 'undefined' && 'speechSynthesis' in window
  const Recognition = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null

  const [speaking, setSpeaking] = useState(false)
  const [listening, setListening] = useState(false)
  const [interim, setInterim] = useState('')
  const voiceRef = useRef(null)
  const recRef = useRef(null)
  const onResultRef = useRef(onResult)
  onResultRef.current = onResult

  useEffect(() => {
    if (!synthOk) return undefined
    const load = () => { voiceRef.current = pickFemaleVoice(window.speechSynthesis.getVoices()) }
    load()
    window.speechSynthesis.addEventListener('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load)
  }, [synthOk])

  const stopSpeaking = useCallback(() => {
    if (synthOk) window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [synthOk])

  const speak = useCallback((text) => {
    if (!synthOk || !text) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(cleanForSpeech(text))
    if (voiceRef.current) { u.voice = voiceRef.current; u.lang = voiceRef.current.lang }
    else u.lang = 'en-IN'
    u.pitch = 1.12
    u.rate = 1
    u.onstart = () => setSpeaking(true)
    u.onend = () => setSpeaking(false)
    u.onerror = () => setSpeaking(false)
    window.speechSynthesis.speak(u)
  }, [synthOk])

  const startListening = useCallback(() => {
    if (!Recognition) return
    stopSpeaking()
    const rec = new Recognition()
    rec.lang = 'en-IN'
    rec.interimResults = true
    rec.maxAlternatives = 1
    let finalText = ''
    rec.onresult = (e) => {
      let interimText = ''
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i]
        if (r.isFinal) finalText += r[0].transcript
        else interimText += r[0].transcript
      }
      setInterim(finalText + interimText)
    }
    rec.onend = () => {
      setListening(false)
      setInterim('')
      if (finalText.trim()) onResultRef.current && onResultRef.current(finalText.trim())
    }
    rec.onerror = () => { setListening(false); setInterim('') }
    recRef.current = rec
    setListening(true)
    try { rec.start() } catch { setListening(false) }
  }, [Recognition, stopSpeaking])

  const stopListening = useCallback(() => {
    if (recRef.current) recRef.current.stop()
  }, [])

  useEffect(() => () => {
    if (synthOk) window.speechSynthesis.cancel()
    if (recRef.current) { try { recRef.current.abort() } catch { /* ignore */ } }
  }, [synthOk])

  return {
    speak, stopSpeaking, speaking,
    startListening, stopListening, listening, interim,
    canSpeak: synthOk, canListen: Boolean(Recognition),
  }
}
