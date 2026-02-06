import React, { useState } from 'react'

function CharacterReference({ characters, focusCharacter }) {
  const [expanded, setExpanded] = useState(null)
  
  const focusChar = characters.find(c => c.id === focusCharacter)
  const otherChars = characters.filter(c => c.id !== focusCharacter)

  return (
    <div className="space-y-4">
      {/* Focus Character */}
      {focusChar && (
        <div className="bg-purple-50 border-2 border-purple-300 rounded-lg p-4 shadow-lg">
          <h3 className="font-bold text-purple-900 mb-2">Focus: {focusChar.name}</h3>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-semibold text-slate-700">Key Traits:</span>
              <p className="text-slate-600">{focusChar.traits.join(', ')}</p>
            </div>
            {focusChar.keyQuote && (
              <div className="pt-2 border-t border-purple-200">
                <p className="text-slate-700 italic text-xs">"{focusChar.keyQuote}"</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Other Characters */}
      <div className="bg-white rounded-lg shadow-lg p-4">
        <h3 className="font-bold text-slate-800 mb-3">Character Reference</h3>
        <div className="space-y-2">
          {otherChars.map(char => (
            <div key={char.id} className="border-b border-slate-200 last:border-0 pb-2 last:pb-0">
              <button
                onClick={() => setExpanded(expanded === char.id ? null : char.id)}
                className="w-full text-left flex items-center justify-between hover:text-purple-600 transition"
              >
                <span className="font-semibold text-sm">{char.name}</span>
                <span className="text-xs">{expanded === char.id ? '−' : '+'}</span>
              </button>
              
              {expanded === char.id && (
                <div className="mt-2 pl-2 space-y-1 text-xs">
                  <p className="text-slate-600">{char.traits.join(', ')}</p>
                  {char.keyQuote && (
                    <p className="text-slate-500 italic">"{char.keyQuote}"</p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Relationship Map Note */}
      <div className="bg-slate-100 rounded-lg p-4 text-xs text-slate-600">
        <p className="font-semibold mb-1">Remember:</p>
        <p>Consider character relationships and how past choices might influence future actions.</p>
      </div>
    </div>
  )
}

export default CharacterReference
