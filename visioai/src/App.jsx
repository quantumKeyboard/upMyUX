import React, { useState, useCallback, useRef } from 'react'
import ExtensionPanel from './components/ExtensionPanel'
import BrowserPanel from './components/BrowserPanel'
import { parseCustomInstructions } from './utils/smartParser'
import './App.css'

const SITES = [
  { id: 'govportal', name: 'GovPortal', icon: '🏛️', desc: 'Municipal Government Site' },
  { id: 'quickfix', name: 'QuickFix', icon: '🔧', desc: 'Plumbing Small Business' },
  { id: 'shopbasic', name: 'ShopBasic', icon: '🛒', desc: 'E-Commerce Store' },
  { id: 'blog', name: "John's Blog", icon: '📝', desc: 'Personal Portfolio' },
]

const STYLE_PRESETS = [
  { id: 'glassmorphism', name: 'Glassmorphism', icon: '✨', color: '#88c8ff' },
  { id: 'retro', name: 'Retro 80s', icon: '🕹️', color: '#ff2d95' },
  { id: 'minimalist', name: 'Minimalist', icon: '◻️', color: '#8a8a9a' },
  { id: 'cyberpunk', name: 'Cyberpunk', icon: '🌆', color: '#e8ff2d' },
  { id: 'neumorphism', name: 'Neumorphism', icon: '🫧', color: '#b8bec8' },
  { id: 'nature', name: 'Nature & Organic', icon: '🌿', color: '#4caf50' },
]

const UX_ENHANCEMENTS = [
  { id: 'fab', name: 'Floating Action Button', icon: '💬' },
  { id: 'keyboard', name: 'Keyboard Shortcuts Overlay', icon: '⌨️' },
  { id: 'backtotop', name: 'Back to Top Button', icon: '🔝' },
  { id: 'stickynav', name: 'Sticky Smart Navbar', icon: '📍' },
  { id: 'breadcrumb', name: 'Breadcrumb Navigation', icon: '🧭' },
  { id: 'accessibility', name: 'Accessibility Boost', icon: '♿' },
  { id: 'darkmode', name: 'Dark Mode Toggle', icon: '🌙' },
  { id: 'readingprogress', name: 'Reading Progress Bar', icon: '📊' },
  { id: 'tooltips', name: 'Smart Tooltips', icon: '🔍' },
  { id: 'readtime', name: 'Estimated Read Time', icon: '⏱️' },
]

const AI_INSIGHTS = {
  glassmorphism: "Applied frosted glass surfaces, translucent card backgrounds, soft blur layers, and light border highlights to create a modern depth-layered interface.",
  retro: "Transformed the design with neon color palettes, CRT scanline effects, monospaced typography, and 80s-inspired grid layouts for a nostalgic arcade aesthetic.",
  minimalist: "Stripped away visual clutter, introduced generous whitespace, clean typography hierarchy, and a single accent color for a focused, content-first experience.",
  cyberpunk: "Injected angular clip-path shapes, glitch-text effects, circuit-board textures, and neon accent colors to create a futuristic dystopian interface.",
  neumorphism: "Applied soft extruded shadows, muted color palettes, and tactile surface effects to create a modern skeuomorphic design language.",
  nature: "Introduced warm earth tones, organic rounded shapes, botanical patterns, and serif typography to create a natural, calming visual experience.",
}

const DEFAULT_UX = {
  fab: false, keyboard: false, backtotop: false,
  stickynav: false, breadcrumb: false, accessibility: false,
  darkmode: false, readingprogress: false, tooltips: false, readtime: false,
}

export { SITES, STYLE_PRESETS, UX_ENHANCEMENTS, AI_INSIGHTS }

export default function App() {
  const [activeSite, setActiveSite] = useState('govportal')
  const [activeStyle, setActiveStyle] = useState(null)
  const [activeMode, setActiveMode] = useState('visuals')
  const [uxToggles, setUxToggles] = useState({ ...DEFAULT_UX })
  const [showBefore, setShowBefore] = useState(false)
  const [insight, setInsight] = useState(null)
  const [customCSS, setCustomCSS] = useState(null)
  const [transformPhase, setTransformPhase] = useState('idle')
  const [activityLog, setActivityLog] = useState([
    { time: new Date(), type: 'system', message: 'VisioAI engine initialized' },
    { time: new Date(), type: 'system', message: 'DOM parser ready — awaiting target' },
    { time: new Date(), type: 'system', message: 'AMD AI accelerator connected' },
  ])
  const browserRef = useRef(null)

  const addLog = useCallback((type, message) => {
    setActivityLog(prev => [...prev, { time: new Date(), type, message }])
  }, [])

  const runTransformSequence = useCallback((applyFn) => {
    setTransformPhase('scanning')
    addLog('process', 'Initiating DOM scan...')

    setTimeout(() => {
      addLog('process', 'DOM structure mapped — 47 nodes identified')
      setTransformPhase('analyzing')
      addLog('ai', 'AMD AI engine processing style vectors...')

      setTimeout(() => {
        addLog('ai', 'Design tokens generated — applying transformations')
        setTransformPhase('applying')
        applyFn()

        setTimeout(() => {
          setTransformPhase('complete')
          addLog('success', 'Transformation applied successfully')

          setTimeout(() => {
            setTransformPhase('idle')
          }, 800)
        }, 1000)
      }, 1500)
    }, 1500)
  }, [addLog])

  const handleStyleChange = useCallback((styleId) => {
    if (transformPhase !== 'idle') return
    setShowBefore(false)
    addLog('action', `Style preset selected: ${styleId}`)

    runTransformSequence(() => {
      setActiveStyle(styleId)
      setInsight(AI_INSIGHTS[styleId])
      setCustomCSS(null)
    })
  }, [addLog, runTransformSequence, transformPhase])

  const handleUxToggle = useCallback((uxId) => {
    setUxToggles(prev => ({ ...prev, [uxId]: !prev[uxId] }))
    addLog('ux', `UX enhancement toggled: ${uxId}`)
  }, [addLog])

  const handleReset = useCallback(() => {
    setActiveStyle(null)
    setInsight(null)
    setCustomCSS(null)
    setTransformPhase('idle')
    setUxToggles({ ...DEFAULT_UX })
    setShowBefore(false)
    addLog('action', 'Site reset to original state')
  }, [addLog])

  const handleBeforeAfter = useCallback(() => {
    setShowBefore(prev => !prev)
    addLog('action', 'Before/After view toggled')
  }, [addLog])

  const handleSiteChange = useCallback((siteId) => {
    setActiveSite(siteId)
    setActiveStyle(null)
    setInsight(null)
    setCustomCSS(null)
    setShowBefore(false)
    setTransformPhase('idle')
    setUxToggles({ ...DEFAULT_UX })
    addLog('action', `Target site changed to: ${siteId}`)
  }, [addLog])

  const handleCustomApply = useCallback((text) => {
    if (transformPhase !== 'idle') return
    addLog('action', `Custom instruction received: "${text.substring(0, 60)}${text.length > 60 ? '...' : ''}"`)

    const { config, insight: parsedInsight, keywords } = parseCustomInstructions(text, activeSite)
    addLog('ai', `Keywords detected: ${keywords.join(', ')}`)

    runTransformSequence(() => {
      setCustomCSS(config)
      setActiveStyle(null)
      setInsight(parsedInsight)
    })
  }, [addLog, runTransformSequence, activeSite, transformPhase])

  const currentSite = SITES.find(s => s.id === activeSite)
  const url = `https://www.${activeSite === 'blog' ? 'johnsblog' : activeSite}.com`

  return (
    <div className="app">
      <ExtensionPanel
        sites={SITES}
        activeSite={activeSite}
        onSiteChange={handleSiteChange}
        activeMode={activeMode}
        onModeChange={setActiveMode}
        stylePresets={STYLE_PRESETS}
        activeStyle={showBefore ? null : activeStyle}
        onStyleChange={handleStyleChange}
        uxEnhancements={UX_ENHANCEMENTS}
        uxToggles={uxToggles}
        onUxToggle={handleUxToggle}
        onReset={handleReset}
        onBeforeAfter={handleBeforeAfter}
        showBefore={showBefore}
        insight={insight}
        onCustomApply={handleCustomApply}
        transformPhase={transformPhase}
        activityLog={activityLog}
      />
      <BrowserPanel
        url={url}
        siteName={currentSite.name}
        activeSite={activeSite}
        activeStyle={showBefore ? null : activeStyle}
        uxToggles={uxToggles}
        customCSS={customCSS}
        showBefore={showBefore}
        transformPhase={transformPhase}
        ref={browserRef}
      />
    </div>
  )
}
