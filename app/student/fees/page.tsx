'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './fees.module.css'

interface Payment {
  id: number
  description: string
  amount: number
  date: string
  status: 'paid' | 'pending'
  method?: string
}

export default function FeesPage() {
  const router = useRouter()
  const [payments] = useState<Payment[]>([
    {
      id: 1,
      description: 'Tuition Fee - Semester 1',
      amount: 5000,
      date: '2024-01-15',
      status: 'paid',
      method: 'Credit Card'
    },
    {
      id: 2,
      description: 'Library Fee',
      amount: 200,
      date: '2024-01-20',
      status: 'paid',
      method: 'Online Payment'
    },
    {
      id: 3,
      description: 'Lab Fee',
      amount: 500,
      date: '2024-02-10',
      status: 'pending'
    },
    {
      id: 4,
      description: 'Sports Fee',
      amount: 300,
      date: '2024-02-15',
      status: 'pending'
    }
  ])

  const totalFees = payments.reduce((sum, p) => sum + p.amount, 0)
  const paidFees = payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0)
  const pendingFees = totalFees - paidFees

  const paidPayments = payments.filter(p => p.status === 'paid')
  const pendingPayments = payments.filter(p => p.status === 'pending')

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <button onClick={() => router.back()} className={styles.backBtn}>← Back</button>
        <h1>💳 Fee Payment</h1>
      </header>

      {/* Summary Cards */}
      <div className={styles.summaryGrid}>
        <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
          <h3 className={styles.summaryLabel}>Total Fees</h3>
          <p className={styles.summaryValue} style={{ color: 'var(--primary)' }}>₹{totalFees.toFixed(2)}</p>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid #10b981' }}>
          <h3 className={styles.summaryLabel}>Paid</h3>
          <p className={styles.summaryValue} style={{ color: '#10b981' }}>₹{paidFees.toFixed(2)}</p>
        </div>
        <div className="glass-card" style={{ borderLeft: '4px solid #ef4444' }}>
          <h3 className={styles.summaryLabel}>Pending</h3>
          <p className={styles.summaryValue} style={{ color: '#ef4444' }}>₹{pendingFees.toFixed(2)}</p>
        </div>
      </div>

      <div className={styles.content}>
        {/* Pending Payments */}
        {pendingPayments.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Pending Payments</h2>
            <div className={styles.paymentList}>
              {pendingPayments.map(payment => (
                <div key={payment.id} className="glass-card">
                  <div className={styles.paymentHeader}>
                    <div>
                      <h3>{payment.description}</h3>
                      <p className={styles.date}>Due: {new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                    <span className={styles.badge} style={{ background: '#f59e0b' }}>Pending</span>
                  </div>
                  <div className={styles.paymentFooter}>
                    <p className={styles.amount}>₹{payment.amount.toFixed(2)}</p>
                    <button className={styles.payNowBtn}>Pay Now</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Payment History */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Payment History</h2>
          {paidPayments.length === 0 ? (
            <div className="glass-card">
              <p className={styles.empty}>No payment history yet</p>
            </div>
          ) : (
            <div className="glass-card">
              <div className={styles.table}>
                <div className={styles.tableHeader}>
                  <div>Description</div>
                  <div>Date</div>
                  <div>Method</div>
                  <div>Amount</div>
                  <div>Status</div>
                </div>
                {paidPayments.map(payment => (
                  <div key={payment.id} className={styles.tableRow}>
                    <div>{payment.description}</div>
                    <div>{new Date(payment.date).toLocaleDateString()}</div>
                    <div>{payment.method}</div>
                    <div className={styles.tableAmount}>₹{payment.amount.toFixed(2)}</div>
                    <div>
                      <span className={styles.badge} style={{ background: '#10b981' }}>Paid</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
