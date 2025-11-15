'use client'

import { useState, useEffect, FormEvent } from 'react'
import styles from './VideoLectures.module.css'

interface SavedNote {
  title: string
  summary: string
  raw: string
  createdAt: number
}

const STOPWORDS = new Set(['the', 'and', 'a', 'to', 'of', 'in', 'is', 'it', 'that', 'this', 'for', 'on', 'with', 'as', 'are', 'was', 'by', 'an', 'be', 'or', 'from', 'at', 'your', 'you', 'we'])

const lectures = [
  { title: 'Intro to Course', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  { title: 'Lecture 1', src: 'https://www.youtube.com/embed/3JZ_D3ELwOQ' },
  { title: 'Lecture 2', src: 'https://www.youtube.com/embed/oHg5SJYRHA0' }
]

export default function VideoLectures() {
  const [activeVideo, setActiveVideo] = useState(lectures[0].src)
  const [videoUrl, setVideoUrl] = useState('')
  const [transcript, setTranscript] = useState('')
  const [summary, setSummary] = useState('')
  const [notes, setNotes] = useState<SavedNote[]>([])

  const NOTES_KEY = 'edu_video_notes_v1'

  useEffect(() => {
    loadNotes()
  }, [])

  const loadNotes = () => {
    try {
      const stored = JSON.parse(localStorage.getItem(NOTES_KEY) || '[]')
      setNotes(stored)
    } catch (e) {
      setNotes([])
    }
  }

  const saveNotes = (newNotes: SavedNote[]) => {
    localStorage.setItem(NOTES_KEY, JSON.stringify(newNotes))
    setNotes(newNotes)
  }

  const summarizeText = (text: string, maxSentences = 3): string => {
    if (!text) return ''

    const sentences = text.split(/(?<=[\.\?\!])\s+/).map(s => s.trim()).filter(Boolean)
    if (sentences.length <= maxSentences) return sentences.join(' ')

    const freq: Record<string, number> = {}
    text.toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .forEach(w => {
        if (!w || STOPWORDS.has(w)) return
        freq[w] = (freq[w] || 0) + 1
      })

    const scores = sentences.map(s => {
      let score = 0
      s.toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .split(/\s+/)
        .forEach(w => {
          if (!w) return
          score += freq[w] || 0
        })
      return { s, score }
    })

    scores.sort((a, b) => b.score - a.score)
    const top = scores.slice(0, maxSentences)
      .sort((a, b) => text.indexOf(a.s) - text.indexOf(b.s))
      .map(x => x.s)

    return top.join(' ')
  }

  const handlePlayVideo = (e: FormEvent) => {
    e.preventDefault()
    const url = videoUrl.trim()
    if (!url) return

    const embed = toEmbed(url)
    if (!embed) {
      alert('Unsupported URL. Paste a YouTube watch URL.')
      return
    }

    setActiveVideo(embed)
  }

  const toEmbed = (url: string): string | null => {
    try {
      const urlObj = new URL(url)
      if (urlObj.hostname.includes('youtube')) {
        const v = urlObj.searchParams.get('v')
        if (v) return `https://www.youtube.com/embed/${v}`
        
        const paths = urlObj.pathname.split('/')
        return `https://www.youtube.com/embed/${paths.pop()}`
      }
    } catch (e) {
      return null
    }
    return null
  }

  const handleSummarize = () => {
    const text = transcript.trim()
    if (!text) {
      setSummary('Paste a transcript or use the current video.')
      return
    }

    const summ = summarizeText(text, 3)
    setSummary(summ)
  }

  const handleUseCurrentVideo = async () => {
    const src = activeVideo
    const vidMatch = src.match(/embed\/(.*?)($|\?)/)
    if (!vidMatch) {
      alert('No video found in the player.')
      return
    }

    const id = vidMatch[1]
    const watchUrl = `https://www.youtube.com/watch?v=${id}`

    try {
      const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(watchUrl)}&format=json`)
      const data = await res.json()

      const sourceText = `${data.title} by ${data.author_name}.\n${data.author_url || ''}`
      setTranscript(sourceText + '\n\n' + transcript)

      const summ = summarizeText(sourceText + ' ' + (data.title || ''), 3)
      setSummary(summ)
    } catch (err) {
      console.warn(err)
      alert('Could not fetch video metadata. Paste transcript manually.')
    }
  }

  const handleSaveNote = () => {
    const summ = summary.trim()
    const raw = transcript.trim()
    if (!summ) {
      alert('Generate a summary first.')
      return
    }

    const newNotes = [
      {
        title: activeVideo.split('/').pop() || 'Note',
        summary: summ,
        raw: raw,
        createdAt: Date.now()
      },
      ...notes
    ]

    saveNotes(newNotes)
    alert('Note saved locally.')
  }

  const handleDeleteNote = (idx: number) => {
    const newNotes = [...notes]
    newNotes.splice(idx, 1)
    saveNotes(newNotes)
  }

  return (
    <div className={styles.card}>
      <h3>Video Lectures</h3>
      <p className={styles.muted}>Select a lecture or paste a YouTube URL to play.</p>

      <form onSubmit={handlePlayVideo} className={styles.urlForm}>
        <input
          type="text"
          placeholder="YouTube URL (optional)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className={styles.input}
        />
        <button type="submit" className={styles.btn}>Play</button>
      </form>

      <div className={styles.videoList}>
        <div className={styles.tabs}>
          {lectures.map((lecture, idx) => (
            <button
              key={idx}
              className={`${styles.tab} ${activeVideo === lecture.src ? styles.active : ''}`}
              onClick={() => setActiveVideo(lecture.src)}
            >
              {lecture.title}
            </button>
          ))}
        </div>

        <div className={styles.playerWrapper}>
          <iframe
            src={activeVideo}
            allowFullScreen
            className={styles.player}
          />
        </div>

        <div className={styles.notesSection}>
          <h4>Notes & Summarizer</h4>
          <p className={styles.muted}>
            Paste a transcript or use the current video to generate a short summary. This is a local demo summarizer.
          </p>

          <textarea
            placeholder="Paste transcript or notes here"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            className={styles.textarea}
          />

          <div className={styles.noteActions}>
            <button className={styles.btn} onClick={handleSummarize}>Summarize</button>
            <button className={styles.btnOutline} onClick={handleUseCurrentVideo}>
              Use current video
            </button>
            <button className={styles.btn} onClick={handleSaveNote}>Save note</button>
          </div>

          {summary && (
            <div className={styles.summaryOutput}>
              {summary}
            </div>
          )}

          <h5>Saved Notes</h5>
          <div className={styles.savedNotes}>
            {notes.length === 0 ? (
              <div className={styles.muted}>No saved notes yet.</div>
            ) : (
              notes.map((note, idx) => (
                <div key={idx} className={styles.noteItem}>
                  <div className={styles.noteInfo}>
                    <strong>{note.title}</strong>
                    <div className={styles.muted}>
                      {new Date(note.createdAt).toLocaleString()}
                    </div>
                    <div className={styles.noteSummary}>{note.summary}</div>
                  </div>
                  <button className={styles.deleteBtn} onClick={() => handleDeleteNote(idx)}>
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
