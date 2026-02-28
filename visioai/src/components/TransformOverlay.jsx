import React, { useEffect, useState } from 'react'
import './TransformOverlay.css'

export default function TransformOverlay({ phase }) {
  const [analyzeProgress, setAnalyzeProgress] = useState(0)

  useEffect(() => {
    if (phase === 'analyzing') {
      setAnalyzeProgress(0)
      const interval = setInterval(() => {
        setAnalyzeProgress(prev => {
          if (prev >= 100) { clearInterval(interval); return 100 }
          return prev + 2
        })
      }, 28)
      return () => clearInterval(interval)
    }
  }, [phase])

  if (phase === 'idle') return null

  return (
    <div className={`transform-overlay phase-${phase}`}>
      {phase === 'scanning' && <div className="transform-scanline" />}

      <div className="transform-backdrop" />

      <div className="transform-content">
        {phase === 'scanning' && (
          <div className="transform-phase-info">
            <div className="transform-spinner">
              <div className="spinner-ring" />
            </div>
            <span className="transform-phase-text">Scanning DOM structure...</span>
            <span className="transform-phase-sub">Mapping 47 nodes across 12 components</span>
          </div>
        )}

        {phase === 'analyzing' && (
          <div className="transform-phase-info">
            <div className="transform-brain-icon">🧠</div>
            <span className="transform-phase-text">AI analyzing design patterns...</span>
            <div className="transform-progress">
              <div className="transform-progress-track">
                <div
                  className="transform-progress-fill"
                  style={{ width: `${analyzeProgress}%` }}
                />
              </div>
              <span className="transform-progress-pct">{analyzeProgress}%</span>
            </div>
            <div className="transform-stats">
              <span className="transform-stat">
                <span className="stat-dot blue" />Colors: 12
              </span>
              <span className="transform-stat">
                <span className="stat-dot purple" />Fonts: 4
              </span>
              <span className="transform-stat">
                <span className="stat-dot green" />Spacing: 28
              </span>
            </div>
          </div>
        )}

        {phase === 'applying' && (
          <div className="transform-phase-info">
            <div className="transform-apply-ripple">
              <div className="ripple-ring r1" />
              <div className="ripple-ring r2" />
              <div className="ripple-ring r3" />
              <span className="ripple-icon">⚡</span>
            </div>
            <span className="transform-phase-text">Applying transformations...</span>
          </div>
        )}

        {phase === 'complete' && (
          <div className="transform-phase-info complete">
            <div className="transform-checkmark">
              <svg viewBox="0 0 52 52">
                <circle cx="26" cy="26" r="25" fill="none" stroke="#4caf50" strokeWidth="2" />
                <path
                  fill="none" stroke="#4caf50" strokeWidth="3"
                  strokeLinecap="round" strokeLinejoin="round"
                  d="M14.1 27.2l7.1 7.2 16.7-16.8"
                />
              </svg>
            </div>
            <span className="transform-phase-text success">Transformation Complete</span>
          </div>
        )}
      </div>
    </div>
  )
}
