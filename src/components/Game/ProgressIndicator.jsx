import React from 'react'

function ProgressIndicator({ scenes, currentSceneId, responses, justSaved }) {
  const acts = ['Act I', 'Act II', 'Act III', 'Act IV', 'Act V']
  
  const scenesByAct = acts.map(act => 
    scenes.filter(scene => scene.act === act)
  )
  
  const totalDecisions = Object.keys(responses).length
  const completionPercent = Math.round((totalDecisions / scenes.length) * 100)

  return (
    <div className="bg-white rounded-lg shadow-lg p-4 sticky top-4">
      <h3 className="font-bold text-slate-800 mb-3">Progress</h3>
      
      {/* Completion Percentage */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm text-slate-600">Complete</span>
          <span className="text-sm font-semibold text-purple-600">{completionPercent}%</span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-purple-600 transition-all duration-500"
            style={{ width: `${completionPercent}%` }}
          />
        </div>
      </div>

      {/* Act Progress */}
      <div className="space-y-3 mb-4">
        {acts.map((act, actIndex) => {
          const actScenes = scenesByAct[actIndex]
          const currentInAct = actScenes.some(s => s.id === currentSceneId)
          const completed = actScenes.every(s => responses[s.id])
          
          return (
            <div key={act} className="flex items-center gap-2">
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                completed ? 'bg-green-500 text-white' :
                currentInAct ? 'bg-purple-500 text-white' :
                'bg-slate-200 text-slate-600'
              }`}>
                {actIndex + 1}
              </div>
              <div className="flex-1">
                <div className={`text-sm font-semibold ${
                  currentInAct ? 'text-purple-600' : 'text-slate-700'
                }`}>
                  {act}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Save Indicator */}
      <div className="pt-3 border-t border-slate-200">
        <div className={`flex items-center gap-2 text-sm transition ${
          justSaved ? 'text-green-600' : 'text-slate-500'
        }`}>
          {justSaved ? (
            <>
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-semibold">Saved ✓</span>
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              <span>Auto-saving</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProgressIndicator
