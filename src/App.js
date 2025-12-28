import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import AdminLayout from './components/AdminLayout'
import UserView from './pages/UserView'
import QuestionView from './pages/QuestionView'

export default function App() {
  const [isLogin, setIsLogin] = useState(() => localStorage.getItem('isLogin') === 'true')

  useEffect(() => {
    if (isLogin) localStorage.setItem('isLogin', 'true')
    else localStorage.removeItem('isLogin')
  }, [isLogin])

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login onLogin={() => setIsLogin(true)} />} />
        <Route
          path="/"
          element={isLogin ? <AdminLayout onLogout={() => setIsLogin(false)} /> : <Navigate to="/login" replace />}
        >
          <Route index element={<Navigate to="/user" replace />} />
          <Route path="user" element={<UserView />} />
          <Route path="question" element={<QuestionView />} />
        </Route>
        <Route path="*" element={<Navigate to={isLogin ? '/user' : '/login'} replace />} />
      </Routes>
    </Router>
  )
}
