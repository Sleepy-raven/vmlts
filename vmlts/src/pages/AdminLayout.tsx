import { useState } from 'react'
import { useAuth }       from '../context/AuthContext'
import BottomNav         from '../components/BottomNav'
import { DashIcon, UsersIcon, ContentIcon, SignOutIcon } from '../components/Icons'
import AdminDashTab      from './tabs/AdminDashTab'
import AdminUsersTab     from './tabs/AdminUsersTab'
import AdminContentTab   from './tabs/AdminContentTab'
import styles from './Layout.module.css'

const TABS = [
  { id: 'dash',    label: 'Dashboard', icon: <DashIcon />    },
  { id: 'users',   label: 'Users',     icon: <UsersIcon />   },
  { id: 'content', label: 'Content',   icon: <ContentIcon /> },
  { id: 'signout', label: 'Sign Out',  icon: <SignOutIcon />  },
]

export default function AdminLayout() {
  const { logout }    = useAuth()
  const [tab, setTab] = useState('dash')

  const handleTab = (id: string) => {
    if (id === 'signout') { logout(); return }
    setTab(id)
  }

  const renderTab = () => {
    switch (tab) {
      case 'dash':    return <AdminDashTab />
      case 'users':   return <AdminUsersTab />
      case 'content': return <AdminContentTab />
      default:        return <AdminDashTab />
    }
  }

  return (
    <div className={styles.shell}>
      <main className={styles.content}>{renderTab()}</main>
      <BottomNav tabs={TABS} active={tab} onChange={handleTab} />
    </div>
  )
}
