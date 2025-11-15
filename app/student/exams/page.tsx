'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './exams.module.css'

interface Exam {
  id: number
  subject: string
  date: string
  time: string
  duration: string
  totalMarks: number
  score?: number
  status: 'upcoming' | 'completed'
}

export default function ExamsPage() {
  const router = useRouter()
  const [exams] = useState<Exam[]>([
    {
      id: 1,
      subject: 'Mathematics',
      date: '2024-02-15',
      time: '10:00 AM',
      duration: '2 hours',
      totalMarks: 100,
      status: 'upcoming'
    },
    {
      id: 2,
      subject: 'Physics',
      date: '2024-02-18',
      time: '2:00 PM',
      duration: '2 hours',
      totalMarks: 100,
      status: 'upcoming'
    },
    {
      id: 3,
      subject: 'Chemistry',
      date: '2024-01-10',
      time: '10:00 AM',
      duration: '2 hours',
      totalMarks: 100,
      score: 92,
      status: 'completed'
    },
    {
      id: 4,
      subject: 'English',
      date: '2024-01-05',
      time: '2:00 PM',
      duration: '2 hours',
      totalMarks: 100,
      score: 88,
      status: 'completed'
    }
  ])

  const upcomingExams = exams.filter(e => e.status === 'upcoming')
  const completedExams = exams.filter(e => e.status === 'completed')

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.back()} className={styles.backBtn}>← Back</button>
        <h1>📋 Exam Schedule</h1>
      </header>

      <div className={styles.content}>
        {/* Upcoming Exams */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Upcoming Exams</h2>
          {upcomingExams.length === 0 ? (
            <div className="glass-card">
              <p className={styles.empty}>No upcoming exams</p>
            </div>
          ) : (
            <div className={styles.examGrid}>
              {upcomingExams.map(exam => (
                <div key={exam.id} className="glass-card">
                  <div className={styles.examHeader}>
                    <h3>{exam.subject}</h3>
                    <span className={styles.badge} style={{ background: 'var(--primary)' }}>Upcoming</span>
                  </div>
                  <div className={styles.examDetails}>
                    <div className={styles.detail}>
                      <span className={styles.label}>Date:</span>
                      <span className={styles.value}>{new Date(exam.date).toLocaleDateString()}</span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.label}>Time:</span>
                      <span className={styles.value}>{exam.time}</span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.label}>Duration:</span>
                      <span className={styles.value}>{exam.duration}</span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.label}>Total Marks:</span>
                      <span className={styles.value}>{exam.totalMarks}</span>
                    </div>
                  </div>
                  <button className="btn-primary">View Study Materials</button>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Completed Exams */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Completed Exams</h2>
          {completedExams.length === 0 ? (
            <div className="glass-card">
              <p className={styles.empty}>No completed exams yet</p>
            </div>
          ) : (
            <div className={styles.examGrid}>
              {completedExams.map(exam => (
                <div key={exam.id} className="glass-card">
                  <div className={styles.examHeader}>
                    <h3>{exam.subject}</h3>
                    <span className={styles.badge} style={{ background: '#10b981' }}>Completed</span>
                  </div>
                  <div className={styles.examDetails}>
                    <div className={styles.detail}>
                      <span className={styles.label}>Date:</span>
                      <span className={styles.value}>{new Date(exam.date).toLocaleDateString()}</span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.label}>Score:</span>
                      <span className={styles.value} style={{ 
                        color: exam.score && exam.score >= 80 ? '#10b981' : exam.score && exam.score >= 60 ? '#f59e0b' : '#ef4444',
                        fontWeight: 'bold',
                        fontSize: '1.25rem'
                      }}>
                        {exam.score}/{exam.totalMarks}
                      </span>
                    </div>
                    <div className={styles.detail}>
                      <span className={styles.label}>Percentage:</span>
                      <span className={styles.value}>{exam.score && ((exam.score / exam.totalMarks) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
