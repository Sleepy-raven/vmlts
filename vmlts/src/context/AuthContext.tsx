import React, { createContext, useContext, useState } from 'react'

export type Role = 'learner' | 'admin' | null

interface AuthContextType {
  role: Role
  userEmail: string
  login: (email: string, password: string) => boolean
  logout: () => void
}

const ACCOUNTS: Record<string, { password: string; role: Role }> = {
  'user@vmlts.com':  { password: 'user123',  role: 'learner' },
  'admin@vmlts.com': { password: 'admin123', role: 'admin'   },
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole]           = useState<Role>(null)
  const [userEmail, setUserEmail] = useState('')

  const login = (email: string, password: string): boolean => {
    const account = ACCOUNTS[email.trim().toLowerCase()]
    if (account && account.password === password) {
      setRole(account.role)
      setUserEmail(email.trim().toLowerCase())
      return true
    }
    return false
  }

  const logout = () => {
    setRole(null)
    setUserEmail('')
  }

  return (
    <AuthContext.Provider value={{ role, userEmail, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
