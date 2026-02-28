import React, { forwardRef } from 'react'
import DemoSite from './DemoSite'
import TransformOverlay from './TransformOverlay'
import './BrowserPanel.css'

const BrowserPanel = forwardRef(({
  url, siteName, activeSite, activeStyle,
  uxToggles, customCSS, showBefore, transformPhase
}, ref) => {
  return (
    <div className="browser-panel" ref={ref}>
      {/* Browser Chrome */}
      <div className="browser-chrome">
        <div className="browser-chrome-top">
          <div className="browser-dots">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>
          <div className="browser-tab">
            <span className="browser-tab-icon">🌐</span>
            <span className="browser-tab-title">{siteName}</span>
            <span className="browser-tab-close">×</span>
          </div>
          <div className="browser-tab-spacer"></div>
        </div>
        <div className="browser-toolbar">
          <div className="browser-nav-btns">
            <button className="browser-nav-btn">←</button>
            <button className="browser-nav-btn">→</button>
            <button className="browser-nav-btn refresh">↻</button>
          </div>
          <div className="browser-url-bar">
            <span className="browser-url-lock">🔒</span>
            <span className="browser-url-text">{url}</span>
          </div>
          <div className="browser-extra-btns">
            <button className="browser-nav-btn">☆</button>
            <button className="browser-nav-btn">⋮</button>
          </div>
        </div>
      </div>

      {/* Browser Viewport */}
      <div className="browser-viewport">
        <TransformOverlay phase={transformPhase} />
        <DemoSite
          siteId={activeSite}
          styleId={activeStyle}
          uxToggles={uxToggles}
          customCSS={customCSS}
        />
      </div>
    </div>
  )
})

BrowserPanel.displayName = 'BrowserPanel'
export default BrowserPanel
