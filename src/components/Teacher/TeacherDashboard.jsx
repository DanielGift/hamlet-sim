import React, { useState, useEffect } from 'react'
import { getAllUsers, getAllProgress, getAllSubmissions } from '../../firebase/firestore'
import StudentRoster from './StudentRoster'
import SubmissionViewer from './SubmissionViewer'

function TeacherDashboard() {
  const [users, setUsers] = useState([])
  const [progress, setProgress] = useState([])
  const [submissions, setSubmissions] = useState([])
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, completed, in-progress
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadDashboardData()
  }, [])

  async function loadDashboardData() {
    setLoading(true)
    try {
      const [usersData, progressData, submissionsData] = await Promise.all([
        getAllUsers(),
        getAllProgress(),
        getAllSubmissions()
      ])
      
      setUsers(usersData.filter(u => u.role === 'student'))
      setProgress(progressData)
      setSubmissions(submissionsData)
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    }
    setLoading(false)
  }

  function getStudentData(userId) {
    const user = users.find(u => u.id === userId)
    const prog = progress.find(p => p.id === userId)
    const sub = submissions.find(s => s.id === userId || s.userId === userId)
    
    return { user, progress: prog, submission: sub }
  }

  const filteredUsers = users.filter(user => {
    const prog = progress.find(p => p.id === user.id)
    
    // Filter by completion status
    if (filter === 'completed' && !prog?.completedAt) return false
    if (filter === 'in-progress' && prog?.completedAt) return false
    
    // Filter by search term
    if (searchTerm) {
      const search = searchTerm.toLowerCase()
      return (
        user.displayName?.toLowerCase().includes(search) ||
        user.email?.toLowerCase().includes(search)
      )
    }
    
    return true
  })

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-xl text-slate-700">Loading dashboard...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Teacher Dashboard</h1>
        <p className="text-slate-600">Monitor student progress and review submissions</p>
      </div>

      {selectedStudent ? (
        <div>
          <button
            onClick={() => setSelectedStudent(null)}
            className="mb-4 px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition flex items-center gap-2"
          >
            ← Back to Roster
          </button>
          <SubmissionViewer 
            studentData={getStudentData(selectedStudent)}
          />
        </div>
      ) : (
        <StudentRoster
          users={filteredUsers}
          progress={progress}
          onSelectStudent={setSelectedStudent}
          filter={filter}
          setFilter={setFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />
      )}
    </div>
  )
}

export default TeacherDashboard
