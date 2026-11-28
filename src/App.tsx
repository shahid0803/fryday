import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react'

import { RealtimeAIClient } from './ai/realtimeClient'
import { AssistantFeed } from './components/AssistantFeed'
import { CinematicIntro } from './components/CinematicIntro'
import { CommandBar } from './components/CommandBar'
import { GenerationProgress } from './components/GenerationProgress'
import { SceneHierarchy } from './components/SceneHierarchy'
import { TelemetryOverlay } from './components/TelemetryOverlay'
import { TopBar } from './components/TopBar'
import { Viewport } from './components/Viewport'
import { createSceneSession } from './scene/sceneSession'
import type { ConnectionState, GenerationState, TranscriptMessage, TransformUpdate } from './types/scene'
import './App.css'

export default function App() {
  const [sceneSession] = useState(() => createSceneSession())
  const scene = useSyncExternalStore(sceneSession.subscribe, sceneSession.getSnapshot)
  const [status, setStatus] = useState<ConnectionState>('OFFLINE')
  const [generation, setGeneration] = useState<GenerationState>({ status: 'IDLE', progress: 0 })
  const [activeTab, setActiveTab] = useState<string>('WORKSPACE')
  const [leftPanelOpen, setLeftPanelOpen] = useState(true)
  const [rightPanelOpen, setRightPanelOpen] = useState(true)
  const [transformMode, setTransformMode] = useState<'translate' | 'rotate' | 'scale'>('translate')

  // Cinematic intro: bypass if previously seen in this browser
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !localStorage.getItem('fryday_intro_seen')
    } catch {
      return true
    }
  })

  const [transcript, setTranscript] = useState<TranscriptMessage[]>([
    {
      id: 'sys-welcome',
      role: 'assistant',
      text: 'FRYDAY Neural Laboratory active. Geometric scene context loaded.',
      status: 'final',
    },
  ])

  const clientRef = useRef<RealtimeAIClient | null>(null)

  useEffect(() => {
    const client = new RealtimeAIClient()
    client.onStatus(setStatus)
    client.onTranscript(setTranscript)
    client.onGeneration(setGeneration)
    void client.connect()
    clientRef.current = client

    // Keyboard shortcuts for transform mode (W, E, R)
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeElement = document.activeElement
      const isInput = activeElement instanceof HTMLInputElement || activeElement instanceof HTMLTextAreaElement
      if (isInput) return

      if (e.key === 'w' || e.key === 'W') setTransformMode('translate')
      if (e.key === 'e' || e.key === 'E') setTransformMode('rotate')
      if (e.key === 'r' || e.key === 'R') setTransformMode('scale')
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      client.stopListening()
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleIntroComplete = () => {
    setShowIntro(false)
    try {
      localStorage.setItem('fryday_intro_seen', 'true')
    } catch {
      // Ignore localStorage exceptions in private browsing
    }
  }

  const handleReplayIntro = () => {
    setShowIntro(true)
  }

  // Unified Command Bus dispatches:
  const handleSelectObject = (objectId: string) => {
    sceneSession.dispatch({ type: 'selectObject', objectId })
  }

  const handleToggleVisibility = (objectId: string) => {
    const target = sceneSession.getSnapshot().objects.find((object) => object.id === objectId)
    if (target) {
      sceneSession.dispatch({ type: target.visible ? 'hideObject' : 'showObject', objectId })
    }
  }

  const handleTransformChange = (objectId: string, transform: TransformUpdate) => {
    sceneSession.dispatch({ ...transform, type: 'setTransform', objectId })
  }

  const handleCommandSend = async (text: string) => {
    if (!clientRef.current || !text.trim()) return
    await clientRef.current.sendText(text.trim(), sceneSession.transact)
  }

  const handleToggleVoice = async () => {
    if (!clientRef.current) return
    if (status === 'LISTENING') {
      clientRef.current.stopListening()
      return
    }
    await clientRef.current.startListening()
  }

  const selectedObject = useMemo(() => {
    return scene.objects.find((obj) => obj.id === scene.selectedId)
  }, [scene.objects, scene.selectedId])

  return (
    <div className="fryday-shell">
      {/* Cinematic Prologue Sequence */}
      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}

      {/* Atmospheric Glow & Grain Overlays */}
      <div className="fryday-glow-overlay" aria-hidden="true" />
      <div className="fryday-grain" aria-hidden="true" />

      {/* Minimal Top Bar */}
      <TopBar
        status={status}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        leftPanelOpen={leftPanelOpen}
        setLeftPanelOpen={setLeftPanelOpen}
        rightPanelOpen={rightPanelOpen}
        setRightPanelOpen={setRightPanelOpen}
        onReplayIntro={handleReplayIntro}
      />

      {/* Main Laboratory Workspace */}
      <div className="workspace-grid">
        {/* Left Scene Hierarchy Panel */}
        <div className={`left-panel-drawer ${leftPanelOpen ? 'open' : ''} md:relative md:block`}>
          <SceneHierarchy
            sceneName={scene.scene}
            objects={scene.objects}
            selectedId={scene.selectedId}
            onSelect={handleSelectObject}
            onToggleVisibility={handleToggleVisibility}
          />
        </div>

        {/* Center 3D Viewport — The Centerpiece */}
        <main className="relative w-full h-full min-h-0 overflow-hidden" aria-label="3D Canvas Viewport">
          <Viewport
            objects={scene.objects}
            selectedId={scene.selectedId}
            transformMode={transformMode}
            onSelect={handleSelectObject}
            onTransformChange={handleTransformChange}
          />

          {/* Viewport Telemetry HUD */}
          <TelemetryOverlay
            selectedObject={selectedObject}
            totalObjects={scene.objects.length}
            transformMode={transformMode}
            onSetTransformMode={setTransformMode}
          />

          {/* 3D Generation Progress Overlay */}
          <GenerationProgress generation={generation} />

          {/* Floating Command Bar at Bottom of Viewport */}
          <div className="command-dock">
            <CommandBar
              status={status}
              onSend={handleCommandSend}
              onToggleVoice={handleToggleVoice}
              isExecuting={status === 'EXECUTING' || status === 'THINKING'}
            />
          </div>
        </main>

        {/* Right AI Assistant Panel */}
        <div className={`right-panel-drawer ${rightPanelOpen ? 'open' : ''} md:relative md:block`}>
          <AssistantFeed
            transcript={transcript}
            status={status}
          />
        </div>
      </div>
    </div>
  )
}
