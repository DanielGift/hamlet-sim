import React, { useState } from 'react'

function SceneDisplay({ scene }) {
  const [showContext, setShowContext] = useState(false)

  if (!scene) return null

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6 scene-fade-in">
      {/* Act and Scene Title */}
      <div className="mb-4">
        <div className="text-sm text-purple-600 font-semibold mb-1">{scene.act}</div>
        <h2 className="text-3xl font-bold text-slate-800">{scene.title}</h2>
        {scene.isCounterfactual && (
          <div className="mt-2 inline-block px-3 py-1 bg-yellow-100 border-2 border-yellow-400 rounded-full text-sm font-semibold text-yellow-800">
            Interpretive Scenario
          </div>
        )}
      </div>

      {/* Visual Scene - SVG or Icon */}
      <div className="mb-6 bg-gradient-to-br from-slate-100 to-slate-200 rounded-lg p-8 flex items-center justify-center min-h-[200px]">
        {scene.visual === 'ghost' && <GhostSVG />}
        {scene.visual === 'contemplation' && <ContemplationSVG />}
        {scene.visual === 'play' && <PlaySVG />}
        {scene.visual === 'confrontation' && <ConfrontationSVG />}
        {scene.visual === 'duel' && <DuelSVG />}
        {!scene.visual && <DefaultSVG />}
      </div>

      {/* Scene Description */}
      <div className="mb-4">
        <p className="text-slate-700 leading-relaxed text-lg">
          {scene.description}
        </p>
      </div>

      {/* Context Toggle */}
      {scene.context && (
        <div className="border-t pt-4">
          <button
            onClick={() => setShowContext(!showContext)}
            className="text-purple-600 hover:text-purple-800 font-semibold flex items-center gap-2"
          >
            {showContext ? '− Hide' : '+ Show'} Context Recap
          </button>
          
          {showContext && (
            <div className="mt-3 p-4 bg-purple-50 rounded-lg">
              <p className="text-slate-700 leading-relaxed">{scene.context}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Simple SVG Components
function GhostSVG() {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" className="text-slate-400">
      <path d="M60 10 C30 10 20 40 20 60 L20 140 L35 125 L50 140 L60 130 L70 140 L85 125 L100 140 L100 60 C100 40 90 10 60 10 Z" 
            fill="currentColor" opacity="0.3" stroke="currentColor" strokeWidth="2"/>
      <circle cx="50" cy="60" r="5" fill="currentColor"/>
      <circle cx="70" cy="60" r="5" fill="currentColor"/>
    </svg>
  )
}

function ContemplationSVG() {
  return (
    <svg width="120" height="160" viewBox="0 0 120 160" className="text-slate-400">
      <circle cx="60" cy="40" r="20" fill="currentColor" opacity="0.3"/>
      <rect x="45" y="60" width="30" height="60" rx="5" fill="currentColor" opacity="0.3"/>
      <line x1="45" y1="80" x2="25" y2="100" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="25" cy="100" r="8" fill="none" stroke="currentColor" strokeWidth="2"/>
    </svg>
  )
}

function PlaySVG() {
  return (
    <svg width="160" height="120" viewBox="0 0 160 120" className="text-slate-400">
      <rect x="20" y="80" width="120" height="30" rx="5" fill="currentColor" opacity="0.2"/>
      <path d="M40 80 L40 20 L120 20 L120 80" fill="none" stroke="currentColor" strokeWidth="3"/>
      <circle cx="60" cy="50" r="12" fill="currentColor" opacity="0.3"/>
      <circle cx="100" cy="50" r="12" fill="currentColor" opacity="0.3"/>
    </svg>
  )
}

function ConfrontationSVG() {
  return (
    <svg width="160" height="120" viewBox="0 0 160 120" className="text-slate-400">
      <circle cx="50" cy="40" r="15" fill="currentColor" opacity="0.3"/>
      <rect x="38" y="55" width="24" height="45" rx="3" fill="currentColor" opacity="0.3"/>
      <circle cx="110" cy="40" r="15" fill="currentColor" opacity="0.3"/>
      <rect x="98" y="55" width="24" height="45" rx="3" fill="currentColor" opacity="0.3"/>
      <line x1="65" y1="60" x2="95" y2="60" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5"/>
    </svg>
  )
}

function DuelSVG() {
  return (
    <svg width="160" height="120" viewBox="0 0 160 120" className="text-slate-400">
      <line x1="40" y1="90" x2="80" y2="30" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <line x1="120" y1="90" x2="80" y2="30" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="80" cy="30" r="8" fill="currentColor"/>
    </svg>
  )
}

function DefaultSVG() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" className="text-slate-400">
      <rect x="30" y="30" width="60" height="60" rx="8" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="2"/>
      <circle cx="60" cy="60" r="20" fill="currentColor" opacity="0.3"/>
    </svg>
  )
}

export default SceneDisplay
