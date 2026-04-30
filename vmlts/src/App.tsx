import { useState } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import SplashScreen   from './pages/SplashScreen'
import LoginScreen    from './pages/LoginScreen'
import LearnerLayout  from './pages/LearnerLayout'
import AdminLayout    from './pages/AdminLayout'

function AppInner() {
  const { role } = useAuth()
  const [splashDone, setSplashDone] = useState(false)

  if (!splashDone) return <SplashScreen onContinue={() => setSplashDone(true)} />
  if (!role)       return <LoginScreen />
  if (role === 'admin')   return <AdminLayout />
  return <LearnerLayout />
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  )
}
