'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import styles from './Navbar.module.css'
import logo from '@/app/images/logo.jpg'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const handleSignOut = () => {
    router.push('/')
  }

  const navItems = [
    { href: '/students', label: 'Dashboard', icon: '📚' },
    { href: '/student/notices', label: 'Notices', icon: '📢' },
    { href: '/student/assignments', label: 'Assignments', icon: '📝' },
    { href: '/student/attendance', label: 'Attendance', icon: '📅' },
    { href: '/student/exams', label: 'Exams', icon: '📊' },
    { href: '/student/fees', label: 'Fees', icon: '💰' },
    { href: '/student/quiz', label: 'Quiz', icon: '❓' },
    { href: '/student/digilocker', label: 'EduLock', icon: '🔒' },
    { href: '/student/chat', label: 'AI Mentor', icon: '🤖' },
  ]

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const currentPage = navItems.find(item => item.href === pathname) || navItems[0]

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <div className={styles.logo}>
          <Image src={logo} alt="EduVerse Logo" width={40} height={40} className={styles.logoImage} />
          <span className={styles.logoText}>EduVerse</span>
        </div>

        <div className={styles.dropdown} ref={dropdownRef}>
          <button 
            className={styles.dropdownToggle}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <span className={styles.icon}>{currentPage.icon}</span>
            <span>{currentPage.label}</span>
            <span className={styles.arrow}>{isDropdownOpen ? '▲' : '▼'}</span>
          </button>

          {isDropdownOpen && (
            <div className={styles.dropdownMenu}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`${styles.dropdownItem} ${pathname === item.href ? styles.active : ''}`}
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <span className={styles.icon}>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <button onClick={handleSignOut} className={styles.signOutBtn}>
          Sign Out
        </button>
      </div>
    </nav>
  )
}
