import { useState } from 'react'
import styles from './AdminContentTab.module.css'

const LESSONS = [
  { title: 'Intro to Stock Markets', level: 'Beginner',     enrolled: 842, completed: 631, icon: '📈' },
  { title: 'Technical Analysis',     level: 'Intermediate', enrolled: 510, completed: 204, icon: '📊' },
  { title: 'Fundamental Analysis',   level: 'Intermediate', enrolled: 388, completed: 120, icon: '🔍' },
  { title: 'Options & Derivatives',  level: 'Advanced',     enrolled: 97,  completed: 22,  icon: '🏦' },
  { title: 'Crypto & Blockchain',    level: 'Intermediate', enrolled: 460, completed: 190, icon: '₿'  },
]

const CHALLENGES = [
  { name: 'Bull Run Challenge', status: 'Active',   xp: 500, participants: 138, icon: '🏆' },
  { name: 'Speed Trader',       status: 'Active',   xp: 300, participants: 92,  icon: '⚡' },
  { name: 'Overnight Hold',     status: 'Upcoming', xp: 400, participants: 0,   icon: '🌙' },
]

const LEVEL_STYLE: Record<string, { bg: string; color: string }> = {
  Beginner:     { bg: 'rgba(59,130,246,.15)',  color: '#60A5FA'        },
  Intermediate: { bg: 'rgba(0,212,170,.15)',   color: 'var(--accent)'  },
  Advanced:     { bg: 'rgba(139,92,246,.15)',  color: '#A78BFA'        },
}

type SubTab = 'lessons' | 'challenges'

export default function AdminContentTab() {
  const [subTab, setSubTab] = useState<SubTab>('lessons')

  return (
    <div className={styles.wrap}>
      <header className={styles.topbar}>
        <h1 className={styles.title}>Content</h1>
        <button className={styles.addBtn}>+ Add New</button>
      </header>

      <div className={styles.subTabs}>
        <button
          className={`${styles.subTab} ${subTab === 'lessons' ? styles.subTabActive : ''}`}
          onClick={() => setSubTab('lessons')}
        >Lessons</button>
        <button
          className={`${styles.subTab} ${subTab === 'challenges' ? styles.subTabActive : ''}`}
          onClick={() => setSubTab('challenges')}
        >Challenges</button>
      </div>

      {subTab === 'lessons' && (
        <div>
          {LESSONS.map(l => {
            const pct = Math.round((l.completed / l.enrolled) * 100)
            const lvl = LEVEL_STYLE[l.level]
            return (
              <div key={l.title} className={styles.card}>
                <div className={styles.cardTop}>
                  <div className={styles.cardIcon}>{l.icon}</div>
                  <div className={styles.cardInfo}>
                    <p className={styles.cardTitle}>{l.title}</p>
                    <span className={styles.levelTag} style={{ background: lvl.bg, color: lvl.color }}>
                      {l.level}
                    </span>
                  </div>
                  <button className={styles.editBtn}>Edit</button>
                </div>
                <div className={styles.cardStats}>
                  <div className={styles.cStat}>
                    <p className={styles.csVal}>{l.enrolled}</p>
                    <p className={styles.csLabel}>Enrolled</p>
                  </div>
                  <div className={styles.cStat}>
                    <p className={styles.csVal} style={{ color: 'var(--accent)' }}>{l.completed}</p>
                    <p className={styles.csLabel}>Completed</p>
                  </div>
                  <div className={styles.cStat}>
                    <p className={styles.csVal} style={{ color: 'var(--amber)' }}>{pct}%</p>
                    <p className={styles.csLabel}>Rate</p>
                  </div>
                </div>
                <div className={styles.bar}>
                  <div className={styles.barFill} style={{ width: `${pct}%` }} />
                </div>
              </div>
            )
          })}
        </div>
      )}

      {subTab === 'challenges' && (
        <div>
          {CHALLENGES.map(c => (
            <div key={c.name} className={styles.card}>
              <div className={styles.cardTop}>
                <div className={styles.cardIcon}>{c.icon}</div>
                <div className={styles.cardInfo}>
                  <p className={styles.cardTitle}>{c.name}</p>
                  <span
                    className={styles.statusTag}
                    style={{
                      background: c.status === 'Active' ? 'rgba(16,185,129,.15)' : 'rgba(245,158,11,.15)',
                      color:      c.status === 'Active' ? 'var(--green)'         : 'var(--amber)',
                    }}
                  >
                    {c.status}
                  </span>
                </div>
                <button className={styles.editBtn}>Edit</button>
              </div>
              <div className={styles.cardStats}>
                <div className={styles.cStat}>
                  <p className={styles.csVal} style={{ color: 'var(--amber)' }}>{c.xp}</p>
                  <p className={styles.csLabel}>XP Reward</p>
                </div>
                <div className={styles.cStat}>
                  <p className={styles.csVal}>{c.participants}</p>
                  <p className={styles.csLabel}>Participants</p>
                </div>
              </div>
            </div>
          ))}

          <button className={styles.createChallengeBtn}>+ Create Challenge</button>
        </div>
      )}
    </div>
  )
}
