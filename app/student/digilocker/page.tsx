'use client'

import { useState, useEffect, useRef, ChangeEvent, DragEvent, FormEvent } from 'react'
import styles from './digilocker.module.css'
import Navbar from '@/components/Navbar'

interface Document {
  name: string
  data: string
  uploadedAt: number
}

export default function EduLockPage() {
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [hasPassword, setHasPassword] = useState(false)
  const [showSetPassword, setShowSetPassword] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [unlockPassword, setUnlockPassword] = useState('')
  const [documents, setDocuments] = useState<Document[]>([])
  const [dragOver, setDragOver] = useState(false)
  const [chosenFiles, setChosenFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const DOCS_KEY = 'edu_docs_v1'
  const LOCKER_PW_HASH_KEY = 'edu_locker_pw_v1'
  const LOCKER_UNLOCKED_KEY = 'edu_locker_unlocked_v1'

  useEffect(() => {
    const pwHash = localStorage.getItem(LOCKER_PW_HASH_KEY)
    setHasPassword(!!pwHash)
    
    const unlocked = sessionStorage.getItem(LOCKER_UNLOCKED_KEY) === '1'
    setIsUnlocked(unlocked)
    
    if (unlocked) {
      loadDocuments()
    }
  }, [])

  const loadDocuments = () => {
    try {
      const docs = JSON.parse(localStorage.getItem(DOCS_KEY) || '[]')
      setDocuments(docs)
    } catch (e) {
      setDocuments([])
    }
  }

  const saveDocuments = (docs: Document[]) => {
    localStorage.setItem(DOCS_KEY, JSON.stringify(docs))
    setDocuments(docs)
  }

  const sha256hex = async (str: string): Promise<string> => {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str))
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
  }

  const handleSetPassword = async (e: FormEvent) => {
    e.preventDefault()
    if (!password || password.length < 4) {
      alert('Choose a password (min 4 characters)')
      return
    }
    if (password !== confirmPassword) {
      alert('Passwords do not match')
      return
    }

    const hash = await sha256hex(password)
    localStorage.setItem(LOCKER_PW_HASH_KEY, hash)
    setHasPassword(true)
    setShowSetPassword(false)
    setPassword('')
    setConfirmPassword('')
    alert('Password set. You must unlock the locker to access files.')
  }

  const handleUnlock = async (e: FormEvent) => {
    e.preventDefault()
    if (!unlockPassword) {
      alert('Enter locker password')
      return
    }

    const stored = localStorage.getItem(LOCKER_PW_HASH_KEY)
    if (!stored) {
      alert('No password set - create one first.')
      return
    }

    const hash = await sha256hex(unlockPassword)
    if (hash === stored) {
      sessionStorage.setItem(LOCKER_UNLOCKED_KEY, '1')
      setIsUnlocked(true)
      setUnlockPassword('')
      loadDocuments()
    } else {
      alert('Incorrect password')
    }
  }

  const handleLock = () => {
    sessionStorage.removeItem(LOCKER_UNLOCKED_KEY)
    setIsUnlocked(false)
  }

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (!isUnlocked) {
      alert('Unlock the locker first')
      e.target.value = ''
      return
    }
    const files = Array.from(e.target.files || [])
    processFiles(files)
  }

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragOver(false)
    if (!isUnlocked) {
      alert('Unlock the locker first')
      return
    }
    const files = Array.from(e.dataTransfer.files || [])
    processFiles(files)
  }

  const processFiles = (files: File[]) => {
    if (files.length === 0) return
    
    setChosenFiles(files)
    let pending = files.length
    const docs = [...documents]

    files.forEach(f => {
      const reader = new FileReader()
      reader.onload = () => {
        docs.unshift({
          name: f.name,
          data: reader.result as string,
          uploadedAt: Date.now()
        })
        pending--
        if (pending === 0) {
          saveDocuments(docs)
          setChosenFiles([])
          if (fileInputRef.current) fileInputRef.current.value = ''
        }
      }
      reader.onerror = () => {
        pending--
        if (pending === 0) {
          saveDocuments(docs)
          setChosenFiles([])
          if (fileInputRef.current) fileInputRef.current.value = ''
        }
      }
      reader.readAsDataURL(f)
    })
  }

  const handleDelete = (idx: number) => {
    const docs = [...documents]
    docs.splice(idx, 1)
    saveDocuments(docs)
  }

  const handleDownload = (doc: Document) => {
    const a = document.createElement('a')
    a.href = doc.data
    a.download = doc.name
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <div className={styles.wrap}>
      <Navbar />
      
      <main className={styles.mainContent}>
        <div className={styles.header}>
          <h1 className={styles.pageTitle}>🔒 EduLock</h1>
          <p className={styles.subtitle}>Securely store and manage your important documents</p>
        </div>

        <div className={styles.container}>
          {!isUnlocked && (
            <div className={styles.lockScreen}>
              {!hasPassword && !showSetPassword && (
                <div className={styles.card}>
                  <div className={styles.lockIcon}>🔐</div>
                  <h2>Setup EduLock</h2>
                  <p className={styles.muted}>No locker password set. Create one to protect your uploads.</p>
                  <button className={styles.btn} onClick={() => setShowSetPassword(true)}>
                    Set Password
                  </button>
                </div>
              )}

              {showSetPassword && (
                <div className={styles.card}>
                  <div className={styles.lockIcon}>🔑</div>
                  <h2>Create Password</h2>
                  <form onSubmit={handleSetPassword} className={styles.authForm}>
                    <input
                      type="password"
                      placeholder="Set locker password (min 4 chars)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={styles.input}
                    />
                    <input
                      type="password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className={styles.input}
                    />
                    <div className={styles.btnGroup}>
                      <button type="submit" className={styles.btn}>Set Password</button>
                      <button type="button" className={styles.btnOutline} onClick={() => setShowSetPassword(false)}>
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {hasPassword && !showSetPassword && (
                <div className={styles.card}>
                  <div className={styles.lockIcon}>🔒</div>
                  <h2>Unlock EduLock</h2>
                  <p className={styles.muted}>Enter your password to access stored documents.</p>
                  <form onSubmit={handleUnlock} className={styles.authForm}>
                    <input
                      type="password"
                      placeholder="Locker password"
                      value={unlockPassword}
                      onChange={(e) => setUnlockPassword(e.target.value)}
                      className={styles.input}
                      autoFocus
                    />
                    <div className={styles.btnGroup}>
                      <button type="submit" className={styles.btn}>Unlock</button>
                      <button type="button" className={styles.btnOutline} onClick={() => setShowSetPassword(true)}>
                        Change Password
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {isUnlocked && (
            <>
              <div className={styles.controls}>
                <div className={styles.stats}>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber}>{documents.length}</span>
                    <span className={styles.statLabel}>Documents</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statNumber}>
                      {(documents.reduce((acc, doc) => acc + doc.data.length, 0) / 1024).toFixed(0)}
                    </span>
                    <span className={styles.statLabel}>KB Used</span>
                  </div>
                </div>
                <button type="button" className={styles.lockBtn} onClick={handleLock}>
                  🔒 Lock
                </button>
              </div>

              <div
                className={`${styles.dropzone} ${dragOver ? styles.dragover : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
              >
                <div className={styles.dzInner}>
                  <div className={styles.dzIcon}>📁</div>
                  <div className={styles.dzTitle}>Drag & drop files here</div>
                  <div className={styles.muted}>or click the button below to browse</div>
                  {chosenFiles.length > 0 && (
                    <div className={styles.dzFiles}>
                      <strong>Uploading:</strong>
                      {chosenFiles.map((f, idx) => (
                        <div key={idx}>• {f.name}</div>
                      ))}
                    </div>
                  )}
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  hidden
                  onChange={handleFileSelect}
                />
                <button
                  type="button"
                  className={styles.chooseBtn}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Choose Files
                </button>
              </div>

              <div className={styles.documentsSection}>
                <h3 className={styles.sectionTitle}>
                  Your Documents ({documents.length})
                </h3>
                
                {documents.length === 0 ? (
                  <div className={styles.emptyState}>
                    <div className={styles.emptyIcon}>📄</div>
                    <p>No documents uploaded yet</p>
                    <p className={styles.muted}>Upload your first document to get started</p>
                  </div>
                ) : (
                  <div className={styles.docGrid}>
                    {documents.map((doc, idx) => (
                      <div key={idx} className={styles.docCard}>
                        <div className={styles.docIcon}>
                          {doc.name.endsWith('.pdf') ? '📕' : 
                           doc.name.match(/\.(jpg|jpeg|png|gif)$/i) ? '🖼️' : '📄'}
                        </div>
                        <div className={styles.docInfo}>
                          <strong className={styles.docName}>{doc.name}</strong>
                          <div className={styles.docMeta}>
                            <span>{new Date(doc.uploadedAt).toLocaleDateString()}</span>
                            <span>{(doc.data.length / 1024).toFixed(1)} KB</span>
                          </div>
                        </div>
                        <div className={styles.docActions}>
                          <button 
                            className={styles.actionBtn} 
                            onClick={() => handleDownload(doc)}
                            title="Download"
                          >
                            ⬇️
                          </button>
                          <button 
                            className={styles.actionBtnDanger} 
                            onClick={() => handleDelete(idx)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className={styles.note}>
                <strong>📌 Note:</strong> Files are stored in your browser's local storage for demonstration purposes. 
                They may be cleared if you clear browser data or exceed storage limits.
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
