import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../../firebase/config'

function Header({ user, userProfile }) {
  const location = useLocation()
  
  const handleSignOut = async () => {
    try {
      await signOut(auth)
    } catch (error) {
      console.error('Sign out error:', error)
    }
  }
  
  return (
    <header className="bg-slate-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/game" className="text-2xl font-bold hover:text-purple-300 transition">
              Hamlet: An Interactive Character Study
            </Link>
            
            {userProfile?.role === 'teacher' && (
              <nav className="flex gap-4">
                <Link 
                  to="/game" 
                  className={`px-4 py-2 rounded transition ${
                    location.pathname === '/game' 
                      ? 'bg-purple-600' 
                      : 'hover:bg-slate-800'
                  }`}
                >
                  Game
                </Link>
                <Link 
                  to="/teacher" 
                  className={`px-4 py-2 rounded transition ${
                    location.pathname === '/teacher' 
                      ? 'bg-purple-600' 
                      : 'hover:bg-slate-800'
                  }`}
                >
                  Dashboard
                </Link>
              </nav>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-semibold">{user.displayName}</div>
              <div className="text-sm text-slate-300">
                {userProfile?.role === 'teacher' ? 'Teacher' : 'Student'}
                {userProfile?.section && ` • ${userProfile.section}`}
              </div>
            </div>
            
            {user.photoURL && (
              <img 
                src={user.photoURL} 
                alt={user.displayName}
                className="w-10 h-10 rounded-full border-2 border-purple-400"
              />
            )}
            
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
