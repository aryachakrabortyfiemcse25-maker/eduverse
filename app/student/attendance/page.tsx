'use client'

import { useState } from 'react'
import styles from './attendance.module.css'

export default function StudentAttendance() {
  const [attendanceData] = useState([
    { date: '2024-12-01', subject: 'Mathematics', status: 'Present' },
    { date: '2024-11-30', subject: 'Physics', status: 'Present' },
    { date: '2024-11-29', subject: 'Chemistry', status: 'Absent' },
    { date: '2024-11-28', subject: 'English', status: 'Present' },
    { date: '2024-11-27', subject: 'History', status: 'Present' },
  ])

  const presentDays = attendanceData.filter((a) => a.status === 'Present').length
  const totalDays = attendanceData.length
  const percentage = Math.round((presentDays / totalDays) * 100)

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>✓ Attendance Record</h1>

      {/* Attendance Summary */}
      <div className={styles.summaryCard}>
        <h2 className={styles.summaryTitle}>Overall Attendance</h2>
        <div className={styles.summaryContent}>
          <div className={styles.percentage}>{percentage}%</div>
          <div className={styles.stats}>
            <p>Present: {presentDays}/{totalDays} days</p>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        </div>
        {percentage >= 80 ? (
          <p className={styles.statusGood}>✓ Great attendance! Keep it up!</p>
        ) : (
          <p className={styles.statusBad}>⚠ Attendance below 80%. Please improve.</p>
        )}
      </div>

      {/* Attendance List */}
      <div className={styles.listCard}>
        <h2 className={styles.listTitle}>Recent Classes</h2>
        <div className={styles.recordList}>
          {attendanceData.map((record, idx) => (
            <div key={idx} className={styles.recordItem}>
              <div>
                <p className={styles.recordSubject}>{record.subject}</p>
                <p className={styles.recordDate}>
                  {new Date(record.date).toLocaleDateString()}
                </p>
              </div>
              <span className={`${styles.badge} ${record.status === 'Present' ? styles.badgePresent : styles.badgeAbsent}`}>
                {record.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
