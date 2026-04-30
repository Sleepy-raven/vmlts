import styles from './SplashScreen.module.css'

interface Props { onContinue: () => void }

export default function SplashScreen({ onContinue }: Props) {
  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <div className={styles.logoMark}>
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none"
               stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="4,32 14,18 22,26 32,10 40,16" />
            <circle cx="32" cy="10" r="3" fill="white" stroke="none" />
          </svg>
        </div>
        <h1 className={styles.title}>VMLTS</h1>
        <p className={styles.sub}>VIRTUAL MARKET LEARNING</p>
        <p className={styles.tagline}>
          Master financial markets through<br />real simulations &amp; guided learning
        </p>
        <button className={styles.btn} onClick={onContinue}>
          Get Started
        </button>
      </div>
    </div>
  )
}
