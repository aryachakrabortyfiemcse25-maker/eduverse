'use client'

import { useRouter } from 'next/navigation'
import Image from 'next/image'
import styles from './page.module.css'
import logo from './images/logo.jpg'

export default function Home() {
  const router = useRouter()

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Image src={logo} alt="EduVerse Logo" width={44} height={44} style={{ borderRadius: '10px' }} />
          </div>
          <div>
            <div className={styles.brandName}>EduVerse</div>
            <div className={styles.brandTagline}>LearnSphere</div>
          </div>
        </div>
        <nav className={styles.nav}>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a onClick={() => router.push('/auth-test')} className={styles.primary}>Get Started</a>
        </nav>
      </header>

      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <h1>AI-powered learning for curious minds</h1>
            <p className={styles.lead}>
              Personalized lessons, guided mentorship, and real-time feedback — all in one place. 
              Build skills faster with interactive content and micro-practice.
            </p>
            <div className={styles.ctaRow}>
              <button className={`${styles.btn} ${styles.btnPrimary}`} onClick={() => router.push('/auth-test')}>Start Learning</button>
              <button className={`${styles.btn} ${styles.btnOutline}`} onClick={() => router.push('/students')}>Explore Courses</button>
            </div>

            <div className={styles.features} id="features">
              <div className={styles.feature}>
                <h4>Interactive Courses</h4>
                <div className={styles.muted}>Hands-on labs, quizzes, and immediate feedback.</div>
              </div>
              <div className={styles.feature}>
                <h4>Mentor Guidance</h4>
                <div className={styles.muted}>1:1 mentoring sessions and curated learning paths.</div>
              </div>
              <div className={styles.feature}>
                <h4>Progress Tracker</h4>
                <div className={styles.muted}>See your growth and celebrate milestones.</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        © {new Date().getFullYear()} EduVerse — Built for lifelong learners.
      </footer>
    </div>
  )
}
