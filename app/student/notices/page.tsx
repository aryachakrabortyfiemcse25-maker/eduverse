'use client'

import { useState } from 'react'
import styles from './notices.module.css'

export default function StudentNotices() {
  const [notices] = useState([
    {
      id: 1,
      title: 'Holiday Announcement',
      content: 'Winter break starts on December 20th. Classes resume on January 5th.',
      date: '2024-12-10',
      isGlobal: true,
    },
    {
      id: 2,
      title: 'Assignment Due',
      content: 'History assignment on World War II is due by Friday midnight.',
      date: '2024-12-08',
      isGlobal: false,
    },
    {
      id: 3,
      title: 'Library Access',
      content: 'New science fiction section has been added to the library.',
      date: '2024-12-05',
      isGlobal: true,
    },
  ])

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>📢 Notices Board</h1>

      <div className={styles.noticeList}>
        {notices.map((notice) => (
          <div key={notice.id} className={styles.noticeCard}>
            <div className={styles.noticeHeader}>
              <h2 className={styles.noticeTitle}>{notice.title}</h2>
              {notice.isGlobal && (
                <span className={styles.globalBadge}>Global</span>
              )}
            </div>
            <p className={styles.noticeContent}>{notice.content}</p>
            <p className={styles.noticeDate}>
              {new Date(notice.date).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
