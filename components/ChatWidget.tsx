'use client'

import { useState, useRef, useEffect, FormEvent } from 'react'
import styles from './ChatWidget.module.css'

interface Message {
  who: 'user' | 'bot'
  text: string
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { who: 'bot', text: 'Welcome to Edu Assistant — ask about the site, files, or lectures.' }
  ])
  const [input, setInput] = useState('')
  const [showSettings, setShowSettings] = useState(false)
  const [apiKey, setApiKey] = useState('')
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('edu_bot_api_key') || ''
      setApiKey(stored)
    }
  }, [])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages])

  const localBotReply = (msg: string): string => {
    const m = msg.toLowerCase()
    if (m.includes('hello') || m.includes('hi')) {
      return 'Hi! I can help with courses, notes, uploads, and lecture guidance. Try asking "How do I upload files?" or "Summarize the current lecture."'
    }
    if (m.includes('upload')) {
      return 'Go to the Document Locker on the left, unlock the locker (if set), then drag & drop files or use the Choose files button.'
    }
    if (m.includes('summarize') || m.includes('summary')) {
      return 'Paste a transcript into the Notes & Summarizer box or open a lecture and use "Use current video" to get metadata.'
    }
    if (m.includes('todo')) {
      return 'Open the To‑Do list area to add, complete, or delete tasks. I can create a quick task for you if you say the task text.'
    }
    return "I'm a local demo assistant — for richer responses, save an OpenAI API key in settings. You asked: " + msg
  }

  const callOpenAI = async (prompt: string): Promise<string> => {
    const body = {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are a helpful assistant for EduVerse. Keep answers concise and focused.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 400
    }

    // Try Next.js API route
    try {
      const response = await fetch('/api/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (response.ok) {
        const data = await response.json()
        return data.choices?.[0]?.message?.content?.trim() || 'No response from API'
      }
    } catch (err) {
      console.warn('API route failed:', err)
    }

    // Fallback to direct call with stored API key
    const key = localStorage.getItem('edu_bot_api_key')
    if (!key) throw new Error('No API key available (set via chat settings)')

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) throw new Error('OpenAI error: ' + response.status)

    const data = await response.json()
    return data.choices?.[0]?.message?.content?.trim() || 'No response'
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return

    setInput('')
    setMessages(prev => [...prev, { who: 'user', text }])
    setMessages(prev => [...prev, { who: 'bot', text: '…' }])

    try {
      const key = localStorage.getItem('edu_bot_api_key')
      let reply = ''

      if (key) {
        try {
          reply = await callOpenAI(text)
        } catch (e: any) {
          console.warn('API failed', e)
          reply = 'OpenAI API call failed: ' + (e.message || e)
        }
      } else {
        reply = localBotReply(text)
      }

      setMessages(prev => {
        const newMessages = [...prev]
        newMessages[newMessages.length - 1] = { who: 'bot', text: reply }
        return newMessages
      })
    } catch (err: any) {
      setMessages(prev => {
        const newMessages = [...prev]
        newMessages[newMessages.length - 1] = { who: 'bot', text: 'Error: ' + err.message }
        return newMessages
      })
    }
  }

  const handleSave = () => {
    localStorage.setItem('edu_bot_api_key', apiKey.trim())
    alert('API key saved locally.')
  }

  const handleClear = () => {
    localStorage.removeItem('edu_bot_api_key')
    setApiKey('')
    alert('API key cleared from localStorage.')
  }

  const handlePaste = async () => {
    try {
      if (!navigator.clipboard) {
        alert('Clipboard API not available in this environment.')
        return
      }
      const text = (await navigator.clipboard.readText()).trim()
      if (!text) {
        alert('Clipboard is empty. Copy your API key first and try again.')
        return
      }
      setApiKey(text)
      localStorage.setItem('edu_bot_api_key', text)
      alert('API key pasted from clipboard and saved locally.')
    } catch (err) {
      console.error('Clipboard read failed', err)
      alert('Could not read clipboard. Ensure you are running in a secure context.')
    }
  }

  return (
    <>
      <button
        className={styles.toggle}
        onClick={() => setIsOpen(!isOpen)}
        style={{ display: isOpen ? 'none' : 'flex' }}
        title="Chat with EduVerse"
      >
        💬
      </button>

      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <span>Edu Assistant</span>
            <button className={styles.close} onClick={() => setIsOpen(false)}>✕</button>
          </div>

          <div className={styles.body} ref={bodyRef} role="log" aria-live="polite">
            {messages.map((msg, idx) => (
              <div key={idx} className={`${styles.msg} ${msg.who === 'user' ? styles.user : styles.bot}`}>
                <div className={styles.bubble}>{msg.text}</div>
              </div>
            ))}
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <input
              className={styles.input}
              placeholder="Ask me about courses, notes, or lectures..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              autoComplete="off"
            />
            <div className={styles.actions}>
              <button type="submit" className={styles.send}>Send</button>
              <button type="button" className={styles.settingsBtn} onClick={() => setShowSettings(!showSettings)}>
                ⚙
              </button>
            </div>
          </form>

          {showSettings && (
            <div className={styles.settingsPanel}>
              <label>OpenAI API Key (optional)</label>
              <input
                className={styles.apiInput}
                placeholder="sk-... (stored locally)"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
              />
              <div className={styles.settingsBtns}>
                <button onClick={handleSave}>Save</button>
                <button onClick={handleClear}>Clear</button>
                <button onClick={handlePaste}>Paste</button>
              </div>
              <div className={styles.muted}>
                Tip: Using an API key calls OpenAI directly from your browser (CORS and network required). For production, prefer a server proxy.
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
