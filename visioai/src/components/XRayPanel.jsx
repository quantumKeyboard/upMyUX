import React, { useEffect, useRef } from 'react'
import './XRayPanel.css'

const PIPELINE_NODES = [
  { id: 'input', label: 'Input', icon: '📥', phases: ['scanning'] },
  { id: 'dom', label: 'DOM Parser', icon: '🔍', phases: ['scanning'] },
  { id: 'analyzer', label: 'Analyzer', icon: '🎨', phases: ['analyzing'] },
  { id: 'ai', label: 'AMD AI', icon: '🧠', phases: ['analyzing'] },
  { id: 'cssgen', label: 'CSS Gen', icon: '⚙️', phases: ['applying'] },
  { id: 'renderer', label: 'Renderer', icon: '🖥️', phases: ['applying', 'complete'] },
]

const LOG_COLORS = {
  system: '#718096',
  process: '#4299e1',
  ai: '#b794f4',
  action: '#ff6b2b',
  ux: '#48bb78',
  success: '#68d391',
  error: '#fc8181',
}

function formatTime(date) {
  return date.toLocaleTimeString('en-US', {
    hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit',
  })
}

export default function XRayPanel({ transformPhase, activityLog }) {
  const logRef = useRef(null)

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight
    }
  }, [activityLog])

  const phaseOrder = ['scanning', 'analyzing', 'applying', 'complete']
  const currentPhaseIdx = phaseOrder.indexOf(transformPhase)

  return (
    <div className="xray-panel">
      {/* Pipeline */}
      <div className="xray-section">
        <div className="xray-section-header">
          <span className="xray-section-icon">⚡</span>
          <span>Processing Pipeline</span>
          <span className={`xray-pipeline-status ${transformPhase !== 'idle' ? 'active' : ''}`}>
            {transformPhase !== 'idle' ? '● RUNNING' : '○ IDLE'}
          </span>
        </div>
        <div className="xray-pipeline">
          {PIPELINE_NODES.map((node, i) => {
            const nodePhaseIdx = phaseOrder.indexOf(node.phases[0])
            const isActive = node.phases.includes(transformPhase)
            const isPast = transformPhase !== 'idle' && currentPhaseIdx > nodePhaseIdx

            return (
              <React.Fragment key={node.id}>
                {i > 0 && (
                  <div className={`xray-pipe-connector ${isActive || isPast ? 'active' : ''}`}>
                    <div className="xray-pipe-line" />
                    <span className="xray-pipe-arrow">›</span>
                  </div>
                )}
                <div
                  className={`xray-pipe-node ${isActive ? 'active' : ''} ${isPast ? 'past' : ''}`}
                >
                  <span className="xray-pipe-icon">{node.icon}</span>
                  <span className="xray-pipe-label">{node.label}</span>
                  {isActive && <div className="xray-pipe-pulse" />}
                </div>
              </React.Fragment>
            )
          })}
        </div>
      </div>

      {/* Activity Log */}
      <div className="xray-section xray-log-section">
        <div className="xray-section-header">
          <span className="xray-section-icon">📋</span>
          <span>Activity Log</span>
          <span className="xray-log-count">{activityLog.length}</span>
        </div>
        <div className="xray-log" ref={logRef}>
          {activityLog.map((entry, i) => (
            <div key={i} className={`xray-log-entry ${i === activityLog.length - 1 ? 'latest' : ''}`}>
              <span className="xray-log-time">{formatTime(entry.time)}</span>
              <span
                className="xray-log-type"
                style={{ color: LOG_COLORS[entry.type] || '#718096' }}
              >
                [{entry.type.toUpperCase()}]
              </span>
              <span className="xray-log-msg">{entry.message}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="xray-section">
        <div className="xray-section-header">
          <span className="xray-section-icon">🔧</span>
          <span>System Components</span>
        </div>
        <div className="xray-tech-grid">
          <div className="xray-tech-badge ai">
            <div className="xray-tech-top">
              <span>🧠</span>
              <span className="xray-tech-name">AMD AI Engine</span>
            </div>
            <span className="xray-tech-status on">● Active</span>
          </div>
          <div className="xray-tech-badge">
            <div className="xray-tech-top">
              <span>⚛️</span>
              <span className="xray-tech-name">React 19</span>
            </div>
            <span className="xray-tech-status on">● Active</span>
          </div>
          <div className="xray-tech-badge">
            <div className="xray-tech-top">
              <span>🎨</span>
              <span className="xray-tech-name">CSS Houdini</span>
            </div>
            <span className="xray-tech-status on">● Active</span>
          </div>
          <div className="xray-tech-badge">
            <div className="xray-tech-top">
              <span>🔍</span>
              <span className="xray-tech-name">DOM Observer</span>
            </div>
            <span className="xray-tech-status">○ Standby</span>
          </div>
          <div className="xray-tech-badge">
            <div className="xray-tech-top">
              <span>📐</span>
              <span className="xray-tech-name">Layout Engine</span>
            </div>
            <span className="xray-tech-status on">● Active</span>
          </div>
          <div className="xray-tech-badge">
            <div className="xray-tech-top">
              <span>🌐</span>
              <span className="xray-tech-name">Style Transfer</span>
            </div>
            <span className="xray-tech-status">○ Standby</span>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="xray-section">
        <div className="xray-section-header">
          <span className="xray-section-icon">📊</span>
          <span>Performance</span>
        </div>
        <div className="xray-metrics">
          <div className="xray-metric">
            <span className="xray-metric-value">47</span>
            <span className="xray-metric-label">DOM Nodes</span>
          </div>
          <div className="xray-metric">
            <span className="xray-metric-value">128</span>
            <span className="xray-metric-label">Style Rules</span>
          </div>
          <div className="xray-metric">
            <span className="xray-metric-value">~3.8s</span>
            <span className="xray-metric-label">Transform Time</span>
          </div>
          <div className="xray-metric">
            <span className="xray-metric-value">16ms</span>
            <span className="xray-metric-label">Render Frame</span>
          </div>
        </div>
      </div>
    </div>
  )
}
