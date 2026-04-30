import { useState } from 'react'
import { useAuth }   from '../../context/AuthContext'
import { POSITIONS } from '../../types/mockData'
import styles from './ProfileTab.module.css'

export default function ProfileTab() {
  const { logout, userEmail }   = useAuth()
  const [subTab, setSubTab]     = useState<'portfolio' | 'risk'>('portfolio')

  return (
    <div className={styles.wrap}>

      {/* Header */}
      <div className={styles.header}>
        <div className={styles.avatar}>A</div>
        <h2 className={styles.name}>Alex Johnson</h2>
        <p className={styles.email}>{userEmail}</p>
        <span className={styles.badge}>★ Intermediate Trader</span>
      </div>

      {/* Sub-tabs */}
      <div className={styles.subTabs}>
        <button
          className={`${styles.subTab} ${subTab === 'portfolio' ? styles.subTabActive : ''}`}
          onClick={() => setSubTab('portfolio')}
        >Portfolio</button>
        <button
          className={`${styles.subTab} ${subTab === 'risk' ? styles.subTabActive : ''}`}
          onClick={() => setSubTab('risk')}
        >Risk Profile</button>
      </div>

      {/* ── Portfolio ── */}
      {subTab === 'portfolio' && (
        <div className={styles.content}>
          <div className={styles.statGrid}>
            <div className={styles.statBox}>
              <p className={styles.statLabel}>Total Value</p>
              <p className={styles.statVal}>$12,847</p>
            </div>
            <div className={styles.statBox}>
              <p className={styles.statLabel}>Total P&amp;L</p>
              <p className={`${styles.statVal} ${styles.pos}`}>+$2,847</p>
            </div>
            <div className={styles.statBox}>
              <p className={styles.statLabel}>Open Trades</p>
              <p className={styles.statVal}>4</p>
            </div>
            <div className={styles.statBox}>
              <p className={styles.statLabel}>Win Rate</p>
              <p className={styles.statVal} style={{ color: 'var(--accent)' }}>67%</p>
            </div>
          </div>

          <div className={styles.secHead}><span className={styles.secTitle}>Open Positions</span></div>
          <div className={styles.posCard}>
            {POSITIONS.map((p, i) => (
              <div
                key={p.symbol}
                className={styles.posRow}
                style={{ borderBottom: i < POSITIONS.length - 1 ? '1px solid var(--border)' : 'none' }}
              >
                <div>
                  <p className={styles.posSym}>{p.symbol}</p>
                  <p className={styles.posDetail}>{p.type} · {p.size}</p>
                </div>
                <div className={styles.posRight}>
                  <p className={`${styles.posPnl} ${p.positive ? styles.pos : styles.neg}`}>{p.pnl}</p>
                  <p className={`${styles.posPct} ${p.positive ? styles.pos : styles.neg}`}>{p.pnlPct}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Risk Profile ── */}
      {subTab === 'risk' && (
        <div className={styles.content}>
          <div className={styles.riskSummary}>
            <p className={styles.riskLabel}>Current Risk Tier</p>
            <p className={styles.riskTierName}>Intermediate</p>
            <p className={styles.riskDetail}>Max position: $5,000 · Leverage up to 5×</p>
            <div className={styles.bar}>
              <div className={styles.barFill} style={{ width: '55%', background: 'var(--amber)' }} />
            </div>
            <p className={styles.barText}>550 / 1000 XP to Advanced</p>
          </div>

          {[
            { name: 'Beginner',     status: 'Complete',    statusColor: 'var(--green)',  bg: 'rgba(16,185,129,.15)',  pct: 100, barColor: 'var(--green)',  detail: 'Max $1,000 · 2× leverage',  borderColor: 'var(--border)' },
            { name: 'Intermediate', status: 'In Progress', statusColor: 'var(--amber)',  bg: 'rgba(245,158,11,.15)', pct: 55,  barColor: 'var(--amber)',  detail: 'Max $5,000 · 5× leverage',  borderColor: 'var(--amber)'  },
            { name: 'Advanced',     status: 'Locked',      statusColor: 'var(--text3)',  bg: 'var(--bg3)',            pct: 0,   barColor: 'var(--accent)', detail: 'Max $20,000 · 20× leverage', borderColor: 'var(--border)', locked: true },
          ].map(tier => (
            <div
              key={tier.name}
              className={`${styles.tierCard} ${tier.locked ? styles.tierLocked : ''}`}
              style={{ borderColor: tier.borderColor }}
            >
              <div className={styles.tierTop}>
                <span className={styles.tierName}>{tier.name}</span>
                <span className={styles.tierStatus} style={{ background: tier.bg, color: tier.statusColor }}>
                  {tier.status}
                </span>
              </div>
              <div className={styles.bar}>
                <div className={styles.barFill} style={{ width: `${tier.pct}%`, background: tier.barColor }} />
              </div>
              <p className={styles.tierDetail}>{tier.detail}</p>
            </div>
          ))}
        </div>
      )}

      {/* Settings rows */}
      <div className={styles.settingsList}>
        {[
          { icon: '🔔', title: 'Notifications',  sub: 'Price alerts, challenge updates' },
          { icon: '🔒', title: 'Security',        sub: 'Password & 2FA'                 },
          { icon: '❓', title: 'Help & Support',  sub: 'FAQs, contact us'               },
        ].map(s => (
          <div key={s.title} className={styles.settingItem}>
            <div className={styles.settingLeft}>
              <div className={styles.settingIcon}>{s.icon}</div>
              <div>
                <p className={styles.settingTitle}>{s.title}</p>
                <p className={styles.settingSub}>{s.sub}</p>
              </div>
            </div>
            <span className={styles.arrow}>›</span>
          </div>
        ))}
      </div>

      <button className={styles.signOutBtn} onClick={logout}>Sign Out</button>
    </div>
  )
}
