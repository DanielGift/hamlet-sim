import React from 'react'

function StudentRoster({ users, progress, onSelectStudent, filter, setFilter, searchTerm, setSearchTerm }) {
  
  function exportClassSummary() {
    const rows = [
      ['Name', 'Email', 'Section', 'Progress %', 'Responses', 'Completed', 'Last Active']
    ]
    
    users.forEach(user => {
      const prog = progress.find(p => p.id === user.id)
      const responseCount = Object.keys(prog?.responses || {}).length
      const progressPercent = prog ? Math.round((responseCount / 12) * 100) : 0
      
      rows.push([
        user.displayName || '',
        user.email || '',
        user.section || 'None',
        `${progressPercent}%`,
        responseCount,
        prog?.completedAt ? 'Yes' : 'No',
        prog?.updatedAt?.toDate?.()?.toLocaleDateString() || 'Never'
      ])
    })
    
    const csv = rows.map(row => row.map(cell => `"${cell}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `hamlet-class-summary-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Controls */}
      <div className="mb-6 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'all' 
                ? 'bg-purple-600 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            All ({users.length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'completed' 
                ? 'bg-purple-600 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Completed ({progress.filter(p => p.completedAt).length})
          </button>
          <button
            onClick={() => setFilter('in-progress')}
            className={`px-4 py-2 rounded-lg transition ${
              filter === 'in-progress' 
                ? 'bg-purple-600 text-white' 
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            In Progress ({progress.filter(p => !p.completedAt).length})
          </button>
        </div>
        
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-2 border-2 border-slate-300 rounded-lg focus:border-purple-500 focus:outline-none"
          />
          <button
            onClick={exportClassSummary}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
          >
            Export CSV
          </button>
        </div>
      </div>

      {/* Student List */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-slate-300">
              <th className="text-left py-3 px-4 font-semibold text-slate-700">Student</th>
              <th className="text-left py-3 px-4 font-semibold text-slate-700">Section</th>
              <th className="text-center py-3 px-4 font-semibold text-slate-700">Progress</th>
              <th className="text-center py-3 px-4 font-semibold text-slate-700">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-slate-700">Last Active</th>
              <th className="text-center py-3 px-4 font-semibold text-slate-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => {
              const prog = progress.find(p => p.id === user.id)
              const responseCount = Object.keys(prog?.responses || {}).length
              const progressPercent = prog ? Math.round((responseCount / 12) * 100) : 0
              
              return (
                <tr key={user.id} className="border-b border-slate-200 hover:bg-slate-50">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-semibold text-slate-800">{user.displayName}</div>
                      <div className="text-sm text-slate-500">{user.email}</div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {user.section || '—'}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-purple-600"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-slate-700">{progressPercent}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    {prog?.completedAt ? (
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                        Complete
                      </span>
                    ) : prog ? (
                      <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                        In Progress
                      </span>
                    ) : (
                      <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-semibold">
                        Not Started
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-slate-600 text-sm">
                    {prog?.updatedAt?.toDate?.()?.toLocaleDateString() || 'Never'}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => onSelectStudent(user.id)}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition text-sm font-semibold"
                    >
                      View
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        
        {users.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No students match the current filters.
          </div>
        )}
      </div>
    </div>
  )
}

export default StudentRoster
