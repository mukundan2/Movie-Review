import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import './App.css'

function App() {
  const [user, setUser] = useState(() => sessionStorage.getItem('movie-review-user') || '')
  const [name, setName] = useState(() => sessionStorage.getItem('movie-review-name') || '')

  useEffect(() => {
    if (user) {
      sessionStorage.setItem('movie-review-user', user)
      sessionStorage.setItem('movie-review-name', name)
    } else {
      sessionStorage.removeItem('movie-review-user')
      sessionStorage.removeItem('movie-review-name')
    }
  }, [user, name])

  const handleLogin = (email, userName) => {
    setUser(email)
    setName(userName)
  }

  const handleLogout = () => {
    setUser('')
    setName('')
  }

  return (
    <div className="app-shell">
      <Routes>
        <Route
          path="/login"
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" replace />}
        />
        <Route
          path="/"
          element={user ? <Dashboard name={name} onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        />
        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </Routes>
    </div>
  )
}

export default App
