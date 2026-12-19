import { useCallback, useRef, useState } from 'react'
import { buildSystemPrompt, fallbackAnswer, localAnswer } from '../data/jadeKnowledge'

const KEY = import.meta.env.VITE_GEMINI_API_KEY
const MODEL = import.meta.env.VITE_GEMINI_MODEL || 'gemini-2.5-flash'

async function askGemini(history, question) {
  const body = {
    systemInstruction: { parts: [{ text: buildSystemPrompt() }] },
    contents: [
      ...history.slice(-8).map((m) => ({ role: m.from === 'user' ? 'user' : 'model', parts: [{ text: m.text }] })),
      { role: 'user', parts: [{ text: question }] },
    ],
    generationConfig: { temperature: 0.5, maxOutputTokens: 320 },
  }
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${KEY}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) },
  )
  if (!res.ok) throw new Error(`Gemini ${res.status}`)
  const data = await res.json()
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join('') || ''
  if (!text.trim()) throw new Error('empty')
  return text.trim()
}

let uid = 0
const mk = (from, payload) => ({ id: ++uid, from, ...(typeof payload === 'string' ? { text: payload } : payload) })

// Conversation state + the answering pipeline: local knowledge first, Gemini for open questions.
export default function useJade() {
  const [messages, setMessages] = useState([])
  const [typing, setTyping] = useState(false)
  const messagesRef = useRef(messages)
  messagesRef.current = messages

  const push = useCallback((m) => {
    setMessages((prev) => [...prev, m])
  }, [])

  const greet = useCallback((text) => {
    setMessages((prev) => (prev.length ? prev : [mk('jade', text)]))
  }, [])

  const ask = useCallback(async (raw) => {
    const question = raw.trim()
    if (!question) return null
    push(mk('user', question))
    setTyping(true)

    const history = messagesRef.current
    const local = localAnswer(question)
    let reply = local

    if (!reply && KEY) {
      try {
        const text = await askGemini(history, question)
        reply = { text }
      } catch {
        reply = null
      }
    }
    if (!reply) reply = fallbackAnswer

    // short human-feeling pause
    await new Promise((r) => setTimeout(r, 450 + Math.min(700, reply.text.length * 4)))
    const msg = mk('jade', reply)
    push(msg)
    setTyping(false)
    return msg
  }, [push])

  return { messages, typing, ask, greet, usingGemini: Boolean(KEY) }
}
