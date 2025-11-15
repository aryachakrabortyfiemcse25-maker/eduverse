'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './assignments.module.css'

interface Assignment {
  id: number
  subject: string
  title: string
  description: string
  dueDate: string
  status: 'pending' | 'submitted'
  submittedDate?: string
}

export default function AssignmentsPage() {
  const router = useRouter()
  const [assignments] = useState<Assignment[]>([
    {
      id: 1,
      subject: 'Mathematics',
      title: 'Calculus Problem Set',
      description: 'Solve problems from Chapter 5: Integration and Differentiation',
      dueDate: '2024-02-20',
      status: 'pending'
    },
    {
      id: 2,
      subject: 'Physics',
      title: 'Newton\'s Laws Lab Report',
      description: 'Complete lab report on Newton\'s three laws of motion experiment',
      dueDate: '2024-02-25',
      status: 'pending'
    },
    {
      id: 3,
      subject: 'English',
      title: 'Essay on Shakespeare',
      description: 'Write a 1500-word essay analyzing themes in Hamlet',
      dueDate: '2024-01-15',
      status: 'submitted',
      submittedDate: '2024-01-14'
    },
    {
      id: 4,
      subject: 'Chemistry',
      title: 'Periodic Table Project',
      description: 'Create an interactive presentation on transition metals',
      dueDate: '2024-01-10',
      status: 'submitted',
      submittedDate: '2024-01-08'
    }
  ])

  const pendingAssignments = assignments.filter(a => a.status === 'pending')
  const submittedAssignments = assignments.filter(a => a.status === 'submitted')

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date()
    const due = new Date(dueDate)
    const diffTime = due.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.back()} className={styles.backBtn}>← Back</button>
        <h1>📝 Assignments</h1>
      </header>

      <div className={styles.content}>
        {/* Pending Assignments */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Pending Assignments ({pendingAssignments.length})</h2>
          {pendingAssignments.length === 0 ? (
            <div className="glass-card">
              <p className={styles.empty}>No pending assignments</p>
            </div>
          ) : (
            <div className={styles.assignmentList}>
              {pendingAssignments.map(assignment => {
                const daysLeft = getDaysUntilDue(assignment.dueDate)
                return (
                  <div key={assignment.id} className="glass-card">
                    <div className={styles.assignmentHeader}>
                      <div>
                        <h3>{assignment.title}</h3>
                        <p className={styles.subject}>{assignment.subject}</p>
                      </div>
                      <span 
                        className={styles.badge} 
                        style={{ 
                          background: daysLeft <= 2 ? '#ef4444' : daysLeft <= 5 ? '#f59e0b' : 'var(--primary)' 
                        }}
                      >
                        {daysLeft > 0 ? `${daysLeft} days left` : 'Overdue'}
                      </span>
                    </div>
                    <p className={styles.description}>{assignment.description}</p>
                    <div className={styles.assignmentFooter}>
                      <div className={styles.dueDate}>
                        <span className={styles.label}>Due:</span>
                        <span className={styles.value}>{new Date(assignment.dueDate).toLocaleDateString()}</span>
                      </div>
                      <button className="btn-primary">Submit Assignment</button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Submitted Assignments */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Submitted Assignments ({submittedAssignments.length})</h2>
          {submittedAssignments.length === 0 ? (
            <div className="glass-card">
              <p className={styles.empty}>No submitted assignments yet</p>
            </div>
          ) : (
            <div className={styles.assignmentList}>
              {submittedAssignments.map(assignment => (
                <div key={assignment.id} className="glass-card">
                  <div className={styles.assignmentHeader}>
                    <div>
                      <h3>{assignment.title}</h3>
                      <p className={styles.subject}>{assignment.subject}</p>
                    </div>
                    <span className={styles.badge} style={{ background: '#10b981' }}>Submitted</span>
                  </div>
                  <p className={styles.description}>{assignment.description}</p>
                  <div className={styles.submittedInfo}>
                    <div className={styles.infoItem}>
                      <span className={styles.label}>Due Date:</span>
                      <span className={styles.value}>{new Date(assignment.dueDate).toLocaleDateString()}</span>
                    </div>
                    <div className={styles.infoItem}>
                      <span className={styles.label}>Submitted On:</span>
                      <span className={styles.value}>{assignment.submittedDate && new Date(assignment.submittedDate).toLocaleDateString()}</span>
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
