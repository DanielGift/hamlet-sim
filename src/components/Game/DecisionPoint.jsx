import React, { useState, useEffect } from 'react'

const SENTENCE_STARTERS = [
  "This choice reflects...",
  "Based on the text, we see that...",
  "Hamlet's character is revealed through...",
  "This decision aligns with...",
  "The evidence suggests that...",
  "In this moment, the character..."
]

function DecisionPoint({ decision, onResponse, saving, previousResponse }) {
  const [selectedChoice, setSelectedChoice] = useState(previousResponse?.choiceIndex ?? null)
  const [justification, setJustification] = useState(previousResponse?.justification ?? '')
  const [showStarters, setShowStarters] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    // Reset when decision changes
    if (previousResponse) {
      setSelectedChoice(previousResponse.choiceIndex)
      setJustification(previousResponse.justification)
    } else {
      setSelectedChoice(null)
      setJustification('')
    }
    setError('')
  }, [decision.id])

  function handleChoiceSelect(index) {
    setSelectedChoice(index)
    setError('')
  }

  function insertStarter(starter) {
    setJustification(starter + ' ')
    setShowStarters(false)
  }

  function validateAndSubmit() {
    if (selectedChoice === null) {
      setError('Please select a choice before continuing.')
      return
    }

    const sentences = justification.trim().split(/[.!?]+/).filter(s => s.trim().length > 0)
    if (sentences.length < 3) {
      setError('Please write at least 3 sentences to justify your choice.')
      return
    }

    if (sentences.length > 6) {
      setError('Please keep your justification to 6 sentences or fewer.')
      return
    }

    if (justification.trim().length < 100) {
      setError('Please provide a more detailed explanation (at least 100 characters).')
      return
    }

    const nextSceneId = decision.options[selectedChoice].nextSceneId
    onResponse(decision.id, selectedChoice, justification.trim(), nextSceneId)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Decision Point</h3>
        <p className="text-lg text-slate-700 leading-relaxed">{decision.prompt}</p>
        
        {decision.isCounterfactual && (
          <div className="mt-3 p-3 bg-yellow-50 border-l-4 border-yellow-400 rounded">
            <p className="text-sm text-yellow-900">
              <strong>Interpretive Scenario:</strong> This moment departs from the original play. 
              Consider how the character would react based on their established traits and motivations.
            </p>
          </div>
        )}
      </div>

      {/* Choices */}
      <div className="space-y-3 mb-6">
        {decision.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleChoiceSelect(index)}
            disabled={!!previousResponse}
            className={`choice-card w-full p-4 rounded-lg border-2 text-left transition ${
              selectedChoice === index
                ? 'border-purple-500 bg-purple-50'
                : 'border-slate-300 bg-white hover:border-purple-300'
            } ${previousResponse ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                selectedChoice === index
                  ? 'border-purple-500 bg-purple-500'
                  : 'border-slate-400'
              }`}>
                {selectedChoice === index && (
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <div className="flex-1">
                <p className="text-slate-800 font-medium">{option.text}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Justification */}
      {selectedChoice !== null && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-lg font-semibold text-slate-800">
              Justify Your Choice
            </label>
            <button
              onClick={() => setShowStarters(!showStarters)}
              className="text-sm text-purple-600 hover:text-purple-800 font-medium"
            >
              {showStarters ? 'Hide' : 'Show'} Sentence Starters
            </button>
          </div>
          
          {showStarters && (
            <div className="mb-3 p-3 bg-slate-50 rounded-lg">
              <p className="text-sm text-slate-600 mb-2">Click a starter to insert:</p>
              <div className="flex flex-wrap gap-2">
                {SENTENCE_STARTERS.map((starter, i) => (
                  <button
                    key={i}
                    onClick={() => insertStarter(starter)}
                    className="px-3 py-1 bg-white border border-slate-300 rounded-full text-sm hover:border-purple-400 hover:bg-purple-50 transition"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <textarea
            value={justification}
            onChange={(e) => setJustification(e.target.value)}
            disabled={!!previousResponse}
            placeholder="Write 3-6 sentences explaining your choice. Reference specific moments, quotes, or character traits from the play to support your reasoning."
            className="w-full p-4 border-2 border-slate-300 rounded-lg focus:border-purple-500 focus:outline-none min-h-[160px] resize-none disabled:bg-slate-50 disabled:cursor-not-allowed"
          />
          
          <div className="mt-2 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              {justification.trim().split(/[.!?]+/).filter(s => s.trim().length > 0).length} sentences • {justification.length} characters
            </p>
            <p className="text-sm text-slate-500">Required: 3-6 sentences, 100+ characters</p>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-500 rounded">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Continue Button */}
      {!previousResponse && (
        <button
          onClick={validateAndSubmit}
          disabled={saving || selectedChoice === null}
          className="w-full py-3 px-6 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-400 text-white font-semibold rounded-lg transition"
        >
          {saving ? 'Saving...' : 'Continue →'}
        </button>
      )}
      
      {previousResponse && (
        <div className="p-4 bg-green-50 border-2 border-green-300 rounded-lg text-center">
          <p className="text-green-800 font-semibold">Response saved! Continue to the next scene.</p>
        </div>
      )}
    </div>
  )
}

export default DecisionPoint
