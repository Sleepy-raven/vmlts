import styles from './BottomNav.module.css'

export interface NavTab {
  id:    string
  label: string
  icon:  React.ReactNode
}

interface Props {
  tabs:     NavTab[]
  active:   string
  onChange: (id: string) => void
}

export default function BottomNav({ tabs, active, onChange }: Props) {
  return (
    <nav className={styles.nav}>
      {tabs.map(t => (
        <button
          key={t.id}
          className={`${styles.item} ${active === t.id ? styles.active : ''}`}
          onClick={() => onChange(t.id)}
        >
          <span className={styles.icon}>{t.icon}</span>
          <span className={styles.label}>{t.label}</span>
        </button>
      ))}
    </nav>
  )
}
