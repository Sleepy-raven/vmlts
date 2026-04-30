import { useState } from 'react'
import styles from './AdminUsersTab.module.css'

const USERS = [
  { initials: 'AJ', name: 'Alex Johnson',  email: 'user@vmlts.com',    tier: 'Intermediate', role: 'Learner', color: 'rgba(0,212,170,.2)',   textColor: 'var(--accent)'  },
  { initials: 'SM', name: 'Sarah Mills',   email: 'sarah@school.edu',  tier: 'Beginner',     role: 'Learner', color: 'rgba(139,92,246,.2)', textColor: '#A78BFA'        },
  { initials: 'KO', name: 'Kwame Osei',    email: 'kwame@school.edu',  tier: 'Intermediate', role: 'Learner', color: 'rgba(245,158,11,.2)', textColor: 'var(--amber)'   },
  { initials: 'FT', name: 'Fatima Torres', email: 'fatima@school.edu', tier: 'Beginner',     role: 'Learner', color: 'rgba(239,68,68,.2)',  textColor: '#FCA5A5'        },
  { initials: 'DS', name: 'David Sarpong', email: 'david@school.edu',  tier: 'Advanced',     role: 'Learner', color: 'rgba(59,130,246,.2)', textColor: '#60A5FA'        },
  { initials: 'EB', name: 'Esi Bonsu',     email: 'esi@school.edu',    tier: 'Beginner',     role: 'Learner', color: 'rgba(16,185,129,.2)', textColor: 'var(--green)'   },
]

const TIER_COLORS: Record<string, string> = {
  Beginner:     'rgba(59,130,246,.15)',
  Intermediate: 'rgba(0,212,170,.15)',
  Advanced:     'rgba(139,92,246,.15)',
}
const TIER_TEXT: Record<string, string> = {
  Beginner:     '#60A5FA',
  Intermediate: 'var(--accent)',
  Advanced:     '#A78BFA',
}

export default function AdminUsersTab() {
  const [search, setSearch] = useState('')

  const filtered = USERS.filter(
    u =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className={styles.wrap}>
      <header className={styles.topbar}>
        <h1 className={styles.title}>Users</h1>
        <span className={styles.count}>{USERS.length} total</span>
      </header>

      {/* Search */}
      <div className={styles.searchWrap}>
        <svg className={styles.searchIcon} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input
          className={styles.searchInput}
          placeholder="Search users…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Stats row */}
      <div className={styles.miniStats}>
        <div className={styles.miniStat}><p className={styles.msVal}>3</p><p className={styles.msLabel}>Beginner</p></div>
        <div className={styles.miniStat}><p className={styles.msVal} style={{ color: 'var(--accent)' }}>2</p><p className={styles.msLabel}>Intermediate</p></div>
        <div className={styles.miniStat}><p className={styles.msVal} style={{ color: '#A78BFA' }}>1</p><p className={styles.msLabel}>Advanced</p></div>
      </div>

      {/* User rows */}
      <div className={styles.userList}>
        {filtered.map(u => (
          <div key={u.email} className={styles.userRow}>
            <div className={styles.userLeft}>
              <div className={styles.userAv} style={{ background: u.color, color: u.textColor }}>
                {u.initials}
              </div>
              <div>
                <p className={styles.userName}>{u.name}</p>
                <p className={styles.userEmail}>{u.email}</p>
              </div>
            </div>
            <span
              className={styles.tierBadge}
              style={{ background: TIER_COLORS[u.tier], color: TIER_TEXT[u.tier] }}
            >
              {u.tier}
            </span>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className={styles.empty}>No users found.</p>
        )}
      </div>
    </div>
  )
}
