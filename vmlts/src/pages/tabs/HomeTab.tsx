import { WATCHLIST } from '../../types/mockData'
import styles from './HomeTab.module.css'

export default function HomeTab() {
  return (
    <div className={styles.wrap}>
      {/* Top bar */}
      <header className={styles.topbar}>
        <div>
          <p className={styles.greeting}>Good morning,</p>
          <h1 className={styles.name}>Alex 👋</h1>
        </div>
        <div className={styles.actions}>
          <button className={styles.notifBtn} aria-label="Notifications">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
            <span className={styles.notifDot}/>
          </button>
          <div className={styles.avatar}>A</div>
        </div>
      </header>

      {/* Balance card */}
      <div className={`${styles.balanceCard} slide-up`}>
        <p className={styles.balLabel}>Portfolio Value</p>
        <h2 className={styles.balAmount}>$12,847.50</h2>
        <span className={styles.balChange}>▲ +$284.20 (2.26%) today</span>
        <div className={styles.balBtns}>
          <button className={`${styles.balBtn} ${styles.primary}`}>Trade</button>
          <button className={styles.balBtn}>Deposit</button>
          <button className={styles.balBtn}>Withdraw</button>
        </div>
      </div>

      {/* Watchlist */}
      <div className={styles.sectionHead}>
        <span className={styles.sectionTitle}>Watchlist</span>
        <button className={styles.sectionLink}>Edit</button>
      </div>

      <div className={styles.watchlist}>
        {WATCHLIST.map(item => (
          <div key={item.symbol} className={styles.wItem}>
            <div className={styles.wLeft}>
              <div className={styles.wIcon} style={{ background: item.color }}>
                {item.symbol.slice(0, 3)}
              </div>
              <div>
                <p className={styles.wName}>{item.name}</p>
                <p className={styles.wMarket}>{item.market}</p>
              </div>
            </div>
            <svg className={styles.spark} viewBox="0 0 60 28" preserveAspectRatio="none">
              <polyline
                points={item.sparkPoints}
                fill="none"
                stroke={item.positive ? 'var(--green)' : 'var(--red)'}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className={styles.wRight}>
              <p className={styles.wPrice}>{item.price}</p>
              <p className={`${styles.wChange} ${item.positive ? styles.pos : styles.neg}`}>
                {item.change}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
