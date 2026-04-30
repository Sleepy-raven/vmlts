import { useState } from 'react'
import { LESSONS, CHALLENGES } from '../../types/mockData'
import styles from './LearnTab.module.css'

const LEVEL_COLORS: Record<string, string> = {
  Beginner:     'rgba(59,130,246,.15)',
  Intermediate: 'rgba(0,212,170,.15)',
  Advanced:     'rgba(139,92,246,.15)',
}
const LEVEL_TEXT: Record<string, string> = {
  Beginner:     '#60A5FA',
  Intermediate: 'var(--accent)',
  Advanced:     '#A78BFA',
}
const LEVEL_BAR: Record<string, string> = {
  Beginner:     'var(--accent2)',
  Intermediate: 'var(--amber)',
  Advanced:     'var(--purple)',
}

export default function LearnTab() {
  const [subTab, setSubTab] = useState<'learn' | 'challenge'>('learn')

  return (
    <div className={styles.wrap}>
      <header className={styles.topbar}>
        <h1 className={styles.title}>Learn &amp; Challenge</h1>
      </header>

      {/* Sub-tabs */}
      <div className={styles.subTabs}>
        <button
          className={`${styles.subTab} ${subTab === 'learn' ? styles.subTabActive : ''}`}
          onClick={() => setSubTab('learn')}
        >Learn</button>
        <button
          className={`${styles.subTab} ${subTab === 'challenge' ? styles.subTabActive : ''}`}
          onClick={() => setSubTab('challenge')}
        >Challenge</button>
      </div>

      {subTab === 'learn' && (
        <div className={styles.learnContent}>
          {/* Progress overview */}
          <div className={styles.overviewCard}>
            <div className={styles.overviewTop}>
              <span className={styles.overviewLabel}>Overall Progress</span>
              <span className={styles.overviewPct}>38%</span>
            </div>
            <div className={styles.bar}><div className={styles.barFill} style={{ width: '38%' }}/></div>
            <div className={styles.overviewStats}>
              <div className={styles.oStat}><span className={styles.oVal} style={{ color: 'var(--accent)' }}>12</span><span className={styles.oLabel}>Completed</span></div>
              <div className={styles.oStat}><span className={styles.oVal}>3</span><span className={styles.oLabel}>In Progress</span></div>
              <div className={styles.oStat}><span className={styles.oVal} style={{ color: 'var(--amber)' }}>850</span><span className={styles.oLabel}>XP Earned</span></div>
            </div>
          </div>

          {/* Lesson cards */}
          {LESSONS.map(l => (
            <div key={l.id} className={`${styles.lessonCard} ${l.locked ? styles.locked : ''}`}>
              <div className={styles.lessonTop}>
                <div>
                  <span className={styles.levelTag} style={{ background: LEVEL_COLORS[l.level], color: LEVEL_TEXT[l.level] }}>
                    {l.level}
                  </span>
                  <p className={styles.lessonTitle}>{l.title}</p>
                  <p className={styles.lessonMeta}>{l.modules} modules · {l.duration}</p>
                </div>
                <div className={styles.lessonIcon} style={{ background: l.color }}>{l.icon}</div>
              </div>
              <div className={styles.lessonProg}>
                <div className={styles.bar}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${l.progress}%`, background: LEVEL_BAR[l.level] }}
                  />
                </div>
                <p className={styles.progText}>
                  {l.locked ? 'Locked — unlock at Intermediate level' : `${l.progress}% complete`}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'challenge' && (
        <div className={styles.challengeContent}>
          <div className={styles.secHead}><span className={styles.secTitle}>Active Challenges</span></div>
          {CHALLENGES.filter(c => !c.upcoming).map(c => (
            <div key={c.id} className={styles.challengeCard}>
              <div className={styles.chTop}>
                <div className={styles.chBadge} style={{ background: c.color }}>{c.icon}</div>
                <div>
                  <p className={styles.chName}>{c.name}</p>
                  <p className={styles.chXp}>+{c.xp} XP · Ends in {c.endsIn}</p>
                </div>
              </div>
              <p className={styles.chDesc}>{c.description}</p>
              <div className={styles.bar} style={{ marginBottom: 6 }}>
                <div className={styles.barFill} style={{ width: `${c.progress}%`, background: 'var(--amber)' }}/>
              </div>
              <p className={styles.progText}>{c.current} / {c.target}</p>
              <button className={styles.chBtn}>Continue</button>
            </div>
          ))}

          <div className={styles.secHead} style={{ marginTop: 8 }}><span className={styles.secTitle}>Upcoming</span></div>
          {CHALLENGES.filter(c => c.upcoming).map(c => (
            <div key={c.id} className={`${styles.challengeCard} ${styles.upcomingCard}`}>
              <div className={styles.chTop}>
                <div className={styles.chBadge} style={{ background: c.color }}>{c.icon}</div>
                <div>
                  <p className={styles.chName}>{c.name}</p>
                  <p className={styles.chXp}>+{c.xp} XP · {c.endsIn}</p>
                </div>
              </div>
              <p className={styles.chDesc}>{c.description}</p>
              <button className={styles.chBtnSecondary}>Notify Me</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
