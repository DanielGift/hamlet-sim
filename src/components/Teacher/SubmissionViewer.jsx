import React from 'react'
import decisions from '../../data/decisions.json'
import scenes from '../../data/scenes.json'

function SubmissionViewer({ studentData }) {
  const { user, progress, submission } = studentData
  
  if (!user) {
    return <div className="text-center py-12 text-slate-500">Student not found.</div>
  }

  const responses = submission?.responses || progress?.responses || {}
  const responseArray = Object.entries(responses).map(([decisionId, response]) => ({
    decisionId,
    ...response
  }))

  function exportSubmission() {
    const data = {
      student: {
        name: user.displayName,
        email: user.email,
        section: user.section
      },
      completedAt: submission?.completedAt?.toDate?.()?.toISOString() || null,
      responses: responseArray
    }
    
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `hamlet-submission-${user.displayName.replace(/\s+/g, '-')}.json`
    a.click()
  }

  return (
    <div className="space-y-6">
      {/* Student Info Header */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 mb-1">{user.displayName}</h2>
            <p className="text-slate-600">{user.email}</p>
            {user.section && (
              <p className="text-slate-500 text-sm mt-1">Section: {user.section}</p>
            )}
          </div>
          <button
            onClick={exportSubmission}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
          >
            Export JSON
          </button>
        </div>
        
        <div className="mt-4 grid grid-cols-3 gap-4">
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600 mb-1">Responses</div>
            <div className="text-2xl font-bold text-slate-800">{responseArray.length}</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600 mb-1">Status</div>
            <div className="text-lg font-semibold text-slate-800">
              {submission?.completedAt ? 'Complete' : 'In Progress'}
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600 mb-1">Completed</div>
            <div className="text-sm font-semibold text-slate-800">
              {submission?.completedAt?.toDate?.()?.toLocaleDateString() || '—'}
            </div>
          </div>
        </div>
      </div>

      {/* Responses */}
      <div className="space-y-4">
        {responseArray.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center text-slate-500">
            No responses yet.
          </div>
        ) : (
          responseArray.map((response, index) => {
            const decision = decisions.find(d => d.id === response.decisionId)
            const scene = scenes.find(s => s.id === decision?.sceneId)
            
            if (!decision) return null
            
            return (
              <div key={response.decisionId} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-sm text-purple-600 font-semibold mb-1">
                      Response {index + 1} • {scene?.act}
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">{scene?.title}</h3>
                    {decision.isCounterfactual && (
                      <span className="inline-block mt-2 px-2 py-1 bg-yellow-100 border border-yellow-300 rounded text-xs font-semibold text-yellow-800">
                        Interpretive Scenario
                      </span>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-600 mb-2">Decision Prompt:</div>
                    <p className="text-slate-700">{decision.prompt}</p>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-slate-600 mb-2">Student's Choice:</div>
                    <div className="p-4 bg-purple-50 border-2 border-purple-200 rounded-lg">
                      <p className="text-slate-800 font-medium">{response.choiceText}</p>
                    </div>
                  </div>

                  <div>
                    <div className="text-sm font-semibold text-slate-600 mb-2">Justification:</div>
                    <div className="p-4 bg-slate-50 border-2 border-slate-200 rounded-lg">
                      <p className="text-slate-700 leading-relaxed">{response.justification}</p>
                    </div>
                  </div>

                  {decision.tags && decision.tags.length > 0 && (
                    <div>
                      <div className="text-sm font-semibold text-slate-600 mb-2">Related Themes:</div>
                      <div className="flex flex-wrap gap-2">
                        {decision.tags.map(tag => (
                          <span 
                            key={tag}
                            className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-xs"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default SubmissionViewer
