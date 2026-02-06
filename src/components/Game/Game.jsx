import React, { useState, useEffect } from 'react'
import { getProgress, saveProgress, saveResponse, completeGame } from '../../firebase/firestore'
import scenes from '../../data/scenes.json'
import decisions from '../../data/decisions.json'
import characters from '../../data/characters.json'

import SceneDisplay from './SceneDisplay'
import DecisionPoint from './DecisionPoint'
import ProgressIndicator from './ProgressIndicator'
import CharacterReference from './CharacterReference'

function Game({ user, userProfile }) {
  const [progress, setProgress] = useState(null)
  const [currentScene, setCurrentScene] = useState(null)
  const [currentDecision, setCurrentDecision] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [justSaved, setJustSaved] = useState(false)
  const [showSection, setShowSection] = useState(!userProfile?.section)

  useEffect(() => {
    loadProgress()
  }, [user.uid])

  useEffect(() => {
    if (progress) {
      const scene = scenes.find(s => s.id === progress.currentSceneId) || scenes[0]
      setCurrentScene(scene)
      
      // Find decision for this scene
      const decision = decisions.find(d => d.sceneId === scene.id)
      setCurrentDecision(decision)
    }
  }, [progress])

  async function loadProgress() {
    setLoading(true)
    try {
      let userProgress = await getProgress(user.uid)
      
      if (!userProgress) {
        // Initialize new progress
        userProgress = {
          currentSceneId: scenes[0].id,
          responses: {},
          completedAt: null
        }
        await saveProgress(user.uid, userProgress)
      }
      
      setProgress(userProgress)
    } catch (error) {
      console.error('Error loading progress:', error)
    }
    setLoading(false)
  }

  async function handleResponse(decisionId, choiceIndex, justification, nextSceneId) {
    setSaving(true)
    try {
      const response = {
        decisionId,
        choiceIndex,
        choiceText: currentDecision.options[choiceIndex].text,
        justification,
        nextSceneId,
        sceneId: currentScene.id
      }
      
      await saveResponse(user.uid, decisionId, response)
      
      // Update local progress
      const updatedResponses = {
        ...progress.responses,
        [decisionId]: response
      }
      
      setProgress({
        ...progress,
        responses: updatedResponses,
        currentSceneId: nextSceneId
      })
      
      // Check if game is complete
      const nextScene = scenes.find(s => s.id === nextSceneId)
      if (nextScene?.isFinal && !progress.completedAt) {
        await completeGame(user.uid)
        setProgress({
          ...progress,
          completedAt: new Date(),
          responses: updatedResponses
        })
      }
      
      showSaveIndicator()
    } catch (error) {
      console.error('Error saving response:', error)
      alert('Failed to save your response. Please try again.')
    }
    setSaving(false)
  }

  function showSaveIndicator() {
    setJustSaved(true)
    setTimeout(() => setJustSaved(false), 2000)
  }

  async function handleSectionSelect(section) {
    const { updateUserSection } = await import('../../firebase/firestore')
    await updateUserSection(user.uid, section)
    setShowSection(false)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="text-xl text-slate-700">Loading your progress...</div>
      </div>
    )
  }

  if (showSection) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">Select Your Class Section</h2>
          <p className="text-slate-600 mb-6">Choose your class period to help your teacher organize submissions.</p>
          
          <div className="space-y-3">
            {['Period 1', 'Period 2', 'Period 3', 'Period 4', 'Period 5', 'Period 6'].map(section => (
              <button
                key={section}
                onClick={() => handleSectionSelect(section)}
                className="w-full px-4 py-3 bg-slate-100 hover:bg-purple-100 border-2 border-slate-300 hover:border-purple-500 rounded-lg transition text-left font-semibold"
              >
                {section}
              </button>
            ))}
          </div>
          
          <button
            onClick={() => setShowSection(false)}
            className="w-full mt-4 text-slate-500 hover:text-slate-700 text-sm"
          >
            Skip for now
          </button>
        </div>
      </div>
    )
  }

  if (progress?.completedAt) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            Congratulations!
          </h2>
          <p className="text-xl text-slate-600 mb-6">
            You have completed your journey through Hamlet.
          </p>
          <p className="text-slate-700 mb-8">
            Your responses have been submitted to your teacher for review. 
            You explored {Object.keys(progress.responses).length} critical decision points 
            and provided thoughtful justifications for each choice.
          </p>
          
          <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 mb-6">
            <p className="text-slate-700 italic">
              "There are more things in heaven and earth, Horatio, 
              than are dreamt of in your philosophy."
            </p>
            <p className="text-slate-600 text-sm mt-2">— Hamlet, Act 1, Scene 5</p>
          </div>
          
          <p className="text-slate-600">
            Your submission is now available for your teacher to review. 
            Thank you for your thoughtful engagement with Shakespeare's masterpiece.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-12 gap-6">
        {/* Left Sidebar - Progress */}
        <div className="col-span-12 lg:col-span-2">
          <ProgressIndicator 
            scenes={scenes}
            currentSceneId={currentScene?.id}
            responses={progress?.responses || {}}
            justSaved={justSaved}
          />
        </div>

        {/* Main Content */}
        <div className="col-span-12 lg:col-span-7">
          <SceneDisplay scene={currentScene} />
          
          {currentDecision && (
            <DecisionPoint
              decision={currentDecision}
              onResponse={handleResponse}
              saving={saving}
              previousResponse={progress?.responses?.[currentDecision.id]}
            />
          )}
        </div>

        {/* Right Sidebar - Character Reference */}
        <div className="col-span-12 lg:col-span-3">
          <CharacterReference 
            characters={characters}
            focusCharacter={currentDecision?.characterFocus}
          />
        </div>
      </div>
    </div>
  )
}

export default Game
