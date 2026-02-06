import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase/config'
import { getUserProfile, createUserProfile } from './firebase/firestore'

import Login from './components/Auth/Login'
import Game from './components/Game/Game'
import TeacherDashboard from './components/Teacher/TeacherDashboard'
import Header from './components/Layout/Header'

function App() {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        
        // Get or create user profile
        let profile = await getUserProfile(firebaseUser.uid)
        
        if (!profile) {
          // Create new profile
          profile = await createUserProfile(firebaseUser.uid, {
            displayName: firebaseUser.displayName,
            email: firebaseUser.email,
            photoURL: firebaseUser.photoURL
          })
        }
        
        setUserProfile(profile)
      } else {
        setUser(null)
        setUserProfile(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <Router basename="/hamlet-sim">
      <div className="min-h-screen bg-slate-50">
        {user && <Header user={user} userProfile={userProfile} />}
        
        <Routes>
          <Route 
            path="/" 
            element={
              user ? <Navigate to="/game" /> : <Login />
            } 
          />
          
          <Route 
            path="/game" 
            element={
              user ? (
                <Game user={user} userProfile={userProfile} />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
          
          <Route 
            path="/teacher" 
            element={
              user && userProfile?.role === 'teacher' ? (
                <TeacherDashboard />
              ) : user ? (
                <Navigate to="/game" />
              ) : (
                <Navigate to="/" />
              )
            } 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
