'use client'

import { useState } from 'react'
import styles from './students.module.css'
import DocumentLocker from '@/components/DocumentLocker'
import TodoList from '@/components/TodoList'
import VideoLectures from '@/components/VideoLectures'
import Navbar from '@/components/Navbar'

export default function StudentsPage() {
  const [stats] = useState({ documents: 12, tasks: 8, videos: 15 })

  return (
    <div className={styles.wrap}>
      <Navbar />

      <main className={styles.mainContent}>
        <h1 className={styles.pageTitle}>📚 Student Dashboard</h1>

        {/* Quick Stats */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard} style={{ borderLeft: '4px solid var(--primary)' }}>
            <h3>Documents</h3>
            <p className={styles.statNumber} style={{ color: 'var(--primary)' }}>{stats.documents}</p>
            <p className={styles.statLabel}>Saved in locker</p>
          </div>
          <div className={styles.statCard} style={{ borderLeft: '4px solid #10b981' }}>
            <h3>Tasks</h3>
            <p className={styles.statNumber} style={{ color: '#10b981' }}>{stats.tasks}</p>
            <p className={styles.statLabel}>In your todo list</p>
          </div>
          <div className={styles.statCard} style={{ borderLeft: '4px solid #f59e0b' }}>
            <h3>Video Lectures</h3>
            <p className={styles.statNumber} style={{ color: '#f59e0b' }}>{stats.videos}</p>
            <p className={styles.statLabel}>Available to watch</p>
          </div>
        </div>

        <div className={styles.grid}>
          <aside>
            <DocumentLocker />
          </aside>

          <section>
            <TodoList />
            <div style={{ marginTop: '16px' }}>
              <VideoLectures />
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
