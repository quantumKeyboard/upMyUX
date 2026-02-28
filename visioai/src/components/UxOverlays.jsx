import React, { useState, useEffect, useRef } from 'react'
import './UxOverlays.css'

export default function UxOverlays({ uxToggles, siteId, styleConfig }) {
  return (
    <>
      {uxToggles.breadcrumb && <Breadcrumb siteId={siteId} />}
      {uxToggles.fab && <FloatingActionButton siteId={siteId} />}
      {uxToggles.keyboard && <KeyboardShortcuts />}
      {uxToggles.backtotop && <BackToTop />}
      {uxToggles.stickynav && <StickyNavbar siteId={siteId} styleConfig={styleConfig} />}
      {uxToggles.accessibility && <AccessibilityBoost />}
      {uxToggles.darkmode && <DarkModeToggle />}
      {uxToggles.readingprogress && <ReadingProgressBar />}
      {uxToggles.tooltips && <SmartTooltips />}
      {uxToggles.readtime && <EstimatedReadTime />}
    </>
  )
}

// ============================================================
// Floating Action Button
// ============================================================
function FloatingActionButton({ siteId }) {
  const [open, setOpen] = useState(false)

  const actions = {
    govportal: [
      { icon: '📞', label: 'Contact' },
      { icon: '🔍', label: 'Search' },
      { icon: '📋', label: 'Services' },
    ],
    quickfix: [
      { icon: '📞', label: 'Call Now' },
      { icon: '📅', label: 'Book' },
      { icon: '💬', label: 'Chat' },
    ],
    shopbasic: [
      { icon: '🔍', label: 'Search' },
      { icon: '🛒', label: 'Cart' },
      { icon: '💬', label: 'Support' },
    ],
    blog: [
      { icon: '✉️', label: 'Contact' },
      { icon: '🔍', label: 'Search' },
      { icon: '🔗', label: 'Share' },
    ],
  }

  const siteActions = actions[siteId] || actions.govportal

  return (
    <div className="ux-fab-container">
      {open && (
        <div className="ux-fab-actions">
          {siteActions.map((action, i) => (
            <button
              key={i}
              className="ux-fab-action"
              style={{ animationDelay: `${i * 0.06}s` }}
              title={action.label}
            >
              <span>{action.icon}</span>
              <span className="ux-fab-action-label">{action.label}</span>
            </button>
          ))}
        </div>
      )}
      <button
        className={`ux-fab-main ${open ? 'open' : ''}`}
        onClick={() => setOpen(!open)}
      >
        <span className="ux-fab-icon">{open ? '✕' : '+'}</span>
      </button>
    </div>
  )
}

// ============================================================
// Keyboard Shortcuts Overlay
// ============================================================
function KeyboardShortcuts() {
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if (e.key === '?') {
        e.preventDefault()
        setShowModal(prev => !prev)
      }
      if (e.key === 'Escape') setShowModal(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <>
      <div className="ux-kbd-badge" onClick={() => setShowModal(true)}>
        Press <kbd>?</kbd> for shortcuts
      </div>
      {showModal && (
        <div className="ux-kbd-overlay" onClick={() => setShowModal(false)}>
          <div className="ux-kbd-modal" onClick={e => e.stopPropagation()}>
            <div className="ux-kbd-modal-header">
              <h3>⌨️ Keyboard Shortcuts</h3>
              <button className="ux-kbd-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="ux-kbd-list">
              <div className="ux-kbd-item"><kbd>?</kbd><span>Toggle shortcuts</span></div>
              <div className="ux-kbd-item"><kbd>H</kbd><span>Go to Home</span></div>
              <div className="ux-kbd-item"><kbd>S</kbd><span>Search</span></div>
              <div className="ux-kbd-item"><kbd>T</kbd><span>Scroll to top</span></div>
              <div className="ux-kbd-item"><kbd>Esc</kbd><span>Close dialogs</span></div>
              <div className="ux-kbd-item"><kbd>Tab</kbd><span>Navigate elements</span></div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

// ============================================================
// Back to Top Button
// ============================================================
function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    const onScroll = () => {
      setVisible(viewport.scrollTop > 150)
    }
    viewport.addEventListener('scroll', onScroll)
    // Check initial position
    onScroll()
    return () => viewport.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const viewport = document.querySelector('.browser-viewport')
    if (viewport) {
      viewport.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <button
      className={`ux-btt ${visible ? 'visible' : ''}`}
      onClick={scrollToTop}
      title="Back to top"
    >
      ↑
    </button>
  )
}

// ============================================================
// Sticky Smart Navbar
// ============================================================
function StickyNavbar({ siteId, styleConfig }) {
  const [visible, setVisible] = useState(true)
  const lastScroll = useRef(0)

  const siteNames = {
    govportal: '🏛️ City of Springfield',
    quickfix: '🔧 QuickFix Plumbing',
    shopbasic: '🛒 ShopBasic',
    blog: "📝 John's Blog",
  }

  const navLinks = {
    govportal: ['Home', 'Services', 'Departments', 'Contact'],
    quickfix: ['Home', 'Services', 'Pricing', 'Contact'],
    shopbasic: ['Home', 'Products', 'Deals', 'Cart'],
    blog: ['Home', 'Blog', 'Projects', 'About'],
  }

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    const onScroll = () => {
      const current = viewport.scrollTop
      setVisible(current < lastScroll.current || current < 60)
      lastScroll.current = current
    }
    viewport.addEventListener('scroll', onScroll)
    return () => viewport.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className={`ux-sticky-nav ${visible ? 'visible' : 'hidden'}`}>
      <span className="ux-sticky-nav-logo">{siteNames[siteId]}</span>
      <div className="ux-sticky-nav-links">
        {(navLinks[siteId] || []).map((link, i) => (
          <a key={i} href="#" className="ux-sticky-nav-link">{link}</a>
        ))}
      </div>
    </div>
  )
}

// ============================================================
// Breadcrumb Navigation
// ============================================================
function Breadcrumb({ siteId }) {
  const pages = {
    govportal: ['Home', 'Public Services', 'Notices'],
    quickfix: ['Home', 'Services', 'Emergency Repair'],
    shopbasic: ['Home', 'Products', 'Electronics'],
    blog: ['Home', 'Blog', 'Recent Posts'],
  }

  const crumbs = pages[siteId] || ['Home']

  return (
    <div className="ux-breadcrumb">
      {crumbs.map((crumb, i) => (
        <span key={i}>
          {i > 0 && <span className="ux-breadcrumb-sep">›</span>}
          <a
            href="#"
            className={`ux-breadcrumb-link ${i === crumbs.length - 1 ? 'current' : ''}`}
          >
            {crumb}
          </a>
        </span>
      ))}
    </div>
  )
}

// ============================================================
// Accessibility Boost
// ============================================================
function AccessibilityBoost() {
  const [fontSize, setFontSize] = useState(0)

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    viewport.classList.add('a11y-boost')
    return () => viewport.classList.remove('a11y-boost')
  }, [])

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    if (fontSize !== 0) {
      viewport.style.fontSize = `${16 + fontSize * 2}px`
    } else {
      viewport.style.fontSize = ''
    }

    return () => { viewport.style.fontSize = '' }
  }, [fontSize])

  return (
    <div className="ux-a11y-toolbar">
      <span className="ux-a11y-label">♿ A11y</span>
      <button className="ux-a11y-btn" onClick={() => setFontSize(f => Math.max(f - 1, -2))}>A-</button>
      <button className="ux-a11y-btn" onClick={() => setFontSize(f => Math.min(f + 1, 4))}>A+</button>
    </div>
  )
}

// ============================================================
// Dark Mode Toggle
// ============================================================
function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    if (isDark) {
      viewport.classList.add('dark-mode-active')
    } else {
      viewport.classList.remove('dark-mode-active')
    }
    return () => viewport.classList.remove('dark-mode-active')
  }, [isDark])

  return (
    <button
      className={`ux-darkmode-toggle ${isDark ? 'dark' : ''}`}
      onClick={() => setIsDark(!isDark)}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span className="ux-darkmode-icon">{isDark ? '☀️' : '🌙'}</span>
      <span className="ux-darkmode-label">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}

// ============================================================
// Reading Progress Bar
// ============================================================
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    const onScroll = () => {
      const scrollHeight = viewport.scrollHeight - viewport.clientHeight
      const pct = scrollHeight > 0 ? (viewport.scrollTop / scrollHeight) * 100 : 0
      setProgress(Math.round(pct))
    }
    viewport.addEventListener('scroll', onScroll)
    onScroll()
    return () => viewport.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="ux-reading-progress">
      <div
        className="ux-reading-progress-fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

// ============================================================
// Smart Tooltips
// ============================================================
function SmartTooltips() {
  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    viewport.classList.add('smart-tooltips-active')
    return () => viewport.classList.remove('smart-tooltips-active')
  }, [])

  return (
    <div className="ux-tooltips-indicator">
      <span className="ux-tooltips-dot" />
      <span>🔍 Smart Tooltips Active</span>
    </div>
  )
}

// ============================================================
// Estimated Read Time
// ============================================================
function EstimatedReadTime() {
  const [readTime, setReadTime] = useState(0)

  useEffect(() => {
    const viewport = document.querySelector('.browser-viewport')
    if (!viewport) return

    const text = viewport.innerText || viewport.textContent || ''
    const words = text.trim().split(/\s+/).length
    const minutes = Math.max(1, Math.ceil(words / 200))
    setReadTime(minutes)
  }, [])

  return (
    <div className="ux-readtime-badge">
      <span className="ux-readtime-icon">⏱️</span>
      <span>~{readTime} min read</span>
    </div>
  )
}