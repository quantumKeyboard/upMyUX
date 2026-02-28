import React, { useState } from 'react'
import XRayPanel from './XRayPanel'
import './ExtensionPanel.css'

export default function ExtensionPanel({
  sites, activeSite, onSiteChange,
  activeMode, onModeChange,
  stylePresets, activeStyle, onStyleChange,
  uxEnhancements, uxToggles, onUxToggle,
  onReset, onBeforeAfter, showBefore,
  insight, onCustomApply,
  transformPhase, activityLog,
}) {
  const [customOpen, setCustomOpen] = useState(false)
  const [customText, setCustomText] = useState('')
  const [loading, setLoading] = useState(false)

  const isTransforming = transformPhase !== 'idle'

  const handleCustomSubmit = async () => {
    if (!customText.trim() || isTransforming) return
    setLoading(true)
    setTimeout(() => {
      onCustomApply(customText)
      setLoading(false)
    }, 600)
  }

  return (
    <div className="extension-panel">
      {/* Header */}
      <div className="ext-header">
        <div className="ext-logo">
          <div className="ext-logo-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="#ff6b2b" strokeWidth="2" fill="none"/>
              <path d="M8 14 L12 10 L16 14 L20 8" stroke="#ff6b2b" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <circle cx="12" cy="10" r="2" fill="#ff6b2b"/>
              <circle cx="20" cy="8" r="2" fill="#ff6b2b"/>
              <path d="M8 18 Q14 22 20 18" stroke="#ff6b2b" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <h1 className="ext-title">VisioAI</h1>
            <p className="ext-tagline">AI-powered design & UX enhancer</p>
          </div>
        </div>
      </div>

      {/* Site Selector */}
      <div className="ext-section">
        <label className="ext-label">Target Site</label>
        <div className="ext-select-wrapper">
          <select
            className="ext-select"
            value={activeSite}
            onChange={e => onSiteChange(e.target.value)}
          >
            {sites.map(s => (
              <option key={s.id} value={s.id}>
                {s.icon} {s.name} — {s.desc}
              </option>
            ))}
          </select>
          <span className="ext-select-arrow">▾</span>
        </div>
      </div>

      {/* Mode Toggle */}
      <div className="ext-mode-toggle">
        <button
          className={`ext-mode-btn ${activeMode === 'visuals' ? 'active' : ''}`}
          onClick={() => onModeChange('visuals')}
        >
          🎨 Visuals
        </button>
        <button
          className={`ext-mode-btn ${activeMode === 'ux' ? 'active' : ''}`}
          onClick={() => onModeChange('ux')}
        >
          ⚡ UX
        </button>
        <button
          className={`ext-mode-btn xray ${activeMode === 'xray' ? 'active' : ''}`}
          onClick={() => onModeChange('xray')}
        >
          🔬 X-Ray
        </button>
      </div>

      {/* Content Area - scrollable */}
      <div className="ext-content">
        {activeMode === 'visuals' && (
          <div className="ext-styles-grid">
            {stylePresets.map(preset => (
              <button
                key={preset.id}
                className={`ext-style-card ${activeStyle === preset.id ? 'active' : ''} ${isTransforming ? 'disabled' : ''}`}
                onClick={() => !isTransforming && onStyleChange(preset.id)}
                style={{ '--card-color': preset.color }}
              >
                <span className="ext-style-icon">{preset.icon}</span>
                <span className="ext-style-name">{preset.name}</span>
                <span className="ext-style-swatch" style={{ background: preset.color }}></span>
              </button>
            ))}
          </div>
        )}

        {activeMode === 'ux' && (
          <div className="ext-ux-list">
            {uxEnhancements.map(ux => (
              <div
                key={ux.id}
                className={`ext-ux-chip ${uxToggles[ux.id] ? 'active' : ''}`}
                onClick={() => onUxToggle(ux.id)}
              >
                <span className="ext-ux-icon">{ux.icon}</span>
                <span className="ext-ux-name">{ux.name}</span>
                <div className={`ext-ux-toggle ${uxToggles[ux.id] ? 'on' : ''}`}>
                  <div className="ext-ux-toggle-knob"></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeMode === 'xray' && (
          <XRayPanel transformPhase={transformPhase} activityLog={activityLog} />
        )}

        {activeMode !== 'xray' && (
          <>
            {/* Custom Instructions */}
            <div className="ext-custom">
              <button
                className="ext-custom-header"
                onClick={() => setCustomOpen(!customOpen)}
              >
                <span>🤖 Custom Instructions</span>
                <span className={`ext-custom-arrow ${customOpen ? 'open' : ''}`}>▸</span>
              </button>
              {customOpen && (
                <div className="ext-custom-body">
                  <textarea
                    className="ext-custom-textarea"
                    placeholder='Try: "Make it dark and professional with blue accents" or "Warm and cozy with rounded corners"'
                    value={customText}
                    onChange={e => setCustomText(e.target.value)}
                    rows={3}
                  />
                  <button
                    className="ext-custom-btn"
                    onClick={handleCustomSubmit}
                    disabled={loading || !customText.trim() || isTransforming}
                  >
                    {loading ? '⏳ Analyzing...' : isTransforming ? '⏳ Transforming...' : '✨ Apply Custom'}
                  </button>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="ext-actions">
              <button className="ext-action-btn reset" onClick={onReset}>
                🔄 Reset Site
              </button>
              <button
                className={`ext-action-btn before-after ${showBefore ? 'active' : ''}`}
                onClick={onBeforeAfter}
              >
                {showBefore ? '👁️ Show After' : '👁️ Before / After'}
              </button>
            </div>
          </>
        )}

        {/* AI Insight Card */}
        {insight && (
          <div className="ext-insight">
            <div className="ext-insight-header">
              <span className="ext-insight-icon">🧠</span>
              <span>AI Insight</span>
            </div>
            <p className="ext-insight-text">{insight}</p>
          </div>
        )}
      </div>
    </div>
  )
}
