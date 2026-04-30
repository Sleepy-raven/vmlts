import { useState } from 'react'
import BottomNav from '../components/BottomNav'
import { HomeIcon, MarketsIcon, LearnIcon, ProfileIcon } from '../components/Icons'
import HomeTab    from './tabs/HomeTab'
import MarketsTab from './tabs/MarketsTab'
import LearnTab   from './tabs/LearnTab'
import ProfileTab from './tabs/ProfileTab'
import styles from './Layout.module.css'

const TABS = [
  { id: 'home',    label: 'Home',    icon: <HomeIcon />    },
  { id: 'markets', label: 'Markets', icon: <MarketsIcon /> },
  { id: 'learn',   label: 'Learn',   icon: <LearnIcon />   },
  { id: 'profile', label: 'Profile', icon: <ProfileIcon /> },
]

export default function LearnerLayout() {
  const [tab, setTab] = useState('home')

  const renderTab = () => {
    switch (tab) {
      case 'home':    return <HomeTab />
      case 'markets': return <MarketsTab />
      case 'learn':   return <LearnTab />
      case 'profile': return <ProfileTab />
      default:        return <HomeTab />
    }
  }

  return (
    <div className={styles.shell}>
      <main className={styles.content}>
        {renderTab()}
      </main>
      <BottomNav tabs={TABS} active={tab} onChange={setTab} />
    </div>
  )
}
