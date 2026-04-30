import styles from './AdminDashTab.module.css'

const STATS = [
  { label: 'Total Users',   val: '1,284', change: '+12 this week', pos: true  },
  { label: 'Active Today',  val: '342',   change: '+8.4%',          pos: true  },
  { label: 'Lessons Done',  val: '8,491', change: '+234 today',     pos: true  },
  { label: 'Challenges',    val: '6',     change: '3 active',       pos: false },
]

const ACTIONS = [
  { icon: '📚', label: 'Add Lesson'    },
  { icon: '🏆', label: 'New Challenge' },
  { icon: '📊', label: 'Analytics'     },
  { icon: '👥', label: 'Manage Users'  },
]

export default function AdminDashTab() {
  return (
    <div className={styles.wrap}>
      <header className={styles.topbar}>
        <div>
          <p className={styles.sub}>Admin Panel</p>
          <h1 className={styles.title}>Dashboard</h1>
        </div>
        <div className={styles.avatar}>AD</div>
      </header>

      <div className={styles.statGrid}>
        {STATS.map(s => (
          <div key={s.label} className={styles.statCard}>
            <p className={styles.statLabel}>{s.label}</p>
            <p className={styles.statVal}>{s.val}</p>
            <p className={`${styles.statChange} ${s.pos ? styles.pos : styles.neutral}`}>{s.change}</p>
          </div>
        ))}
      </div>

      <div className={styles.secHead}><span className={styles.secTitle}>Quick Actions</span></div>
      <div className={styles.actionGrid}>
        {ACTIONS.map(a => (
          <button key={a.label} className={styles.actionCard}>
            <span className={styles.actionIcon}>{a.icon}</span>
            <span className={styles.actionLabel}>{a.label}</span>
          </button>
        ))}
      </div>

      <div className={styles.secHead}><span className={styles.secTitle}>Platform Overview</span></div>
      <div className={styles.overviewCard}>
        {[
          { label: 'Completion Rate', val: '72%',    bar: 72, color: 'var(--accent)' },
          { label: 'Avg. Session',    val: '24 min', bar: 60, color: 'var(--accent2)' },
          { label: 'Challenge Win %', val: '58%',    bar: 58, color: 'var(--amber)'  },
        ].map(m => (
          <div key={m.label} className={styles.metricRow}>
            <div className={styles.metricTop}>
              <span className={styles.metricLabel}>{m.label}</span>
              <span className={styles.metricVal}>{m.val}</span>
            </div>
            <div className={styles.bar}>
              <div className={styles.barFill} style={{ width: `${m.bar}%`, background: m.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
