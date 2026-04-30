import { useState } from 'react'
import { MARKETS } from '../../types/mockData'
import styles from './MarketsTab.module.css'

const FILTERS = ['All', 'Stocks', 'Crypto', 'Forex', 'Indices']
const TIME_FRAMES = ['1H', '1D', '1W', '1M']

// Simple static SVG chart path data per timeframe
const CHART_PATHS: Record<string, string> = {
  '1H': 'M0,90 L40,80 L80,88 L120,70 L160,72 L200,55 L240,60 L280,45 L320,48 L340,40',
  '1D': 'M0,100 L40,80 L80,70 L120,85 L160,55 L200,35 L240,40 L280,25 L320,28 L340,15',
  '1W': 'M0,110 L40,95 L80,60 L120,75 L160,50 L200,40 L240,55 L280,30 L320,20 L340,10',
  '1M': 'M0,120 L40,100 L80,90 L120,70 L160,80 L200,55 L240,45 L280,35 L320,15 L340,20',
}

export default function MarketsTab() {
  const [filter, setFilter]   = useState('All')
  const [tf, setTf]           = useState('1D')

  const filtered = MARKETS.filter(m => {
    if (filter === 'All')     return true
    if (filter === 'Stocks')  return m.type === 'STOCK'
    if (filter === 'Crypto')  return m.type === 'CRYPTO'
    if (filter === 'Forex')   return m.type === 'FOREX'
    return true
  })

  const path = CHART_PATHS[tf]

  return (
    <div className={styles.wrap}>
      <header className={styles.topbar}>
        <h1 className={styles.title}>Markets</h1>
      </header>

      {/* Filter pills */}
      <div className={styles.filters}>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`${styles.pill} ${filter === f ? styles.pillActive : ''}`}
            onClick={() => setFilter(f)}
          >{f}</button>
        ))}
      </div>

      {/* Chart area */}
      <div className={styles.chartCard}>
        <div className={styles.chartHeader}>
          <span className={styles.chartSym}>BTC / USD</span>
          <div className={styles.tfRow}>
            {TIME_FRAMES.map(t => (
              <button
                key={t}
                className={`${styles.tfBtn} ${tf === t ? styles.tfActive : ''}`}
                onClick={() => setTf(t)}
              >{t}</button>
            ))}
          </div>
        </div>
        <div className={styles.chartCanvas}>
          <svg viewBox="0 0 340 140" preserveAspectRatio="none" width="100%" height="140">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#00D4AA" stopOpacity=".28"/>
                <stop offset="100%" stopColor="#00D4AA" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d={`${path} L340,140 L0,140 Z`} fill="url(#chartGrad)" />
            <path d={path} fill="none" stroke="#00D4AA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>

      {/* Market cards */}
      {filtered.map(item => (
        <div key={item.symbol} className={styles.mktCard}>
          <div className={styles.mktTop}>
            <span className={styles.mktPair}>{item.symbol}</span>
            <span className={styles.mktType}>{item.type}</span>
          </div>
          <div className={styles.mktPriceLine}>
            <span className={styles.mktPrice}>{item.price}</span>
            <span className={item.positive ? styles.pos : styles.neg}>{item.change}</span>
          </div>
          <div className={styles.mktStats}>
            <div className={styles.stat}><p className={styles.statL}>24h High</p><p className={styles.statV}>{item.high}</p></div>
            <div className={styles.stat}><p className={styles.statL}>24h Low</p><p className={styles.statV}>{item.low}</p></div>
            <div className={styles.stat}><p className={styles.statL}>Volume</p><p className={styles.statV}>{item.volume}</p></div>
          </div>
          <div className={styles.tradeBtns}>
            <button className={`${styles.tradeBtn} ${styles.buy}`}>Buy / Long</button>
            <button className={`${styles.tradeBtn} ${styles.sell}`}>Sell / Short</button>
          </div>
        </div>
      ))}
    </div>
  )
}
