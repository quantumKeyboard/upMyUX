import React from 'react'

export default function GovPortal({ styleConfig, customCSS }) {
  const s = styleConfig || {}
  const t = (key, fallback) => (s[key] !== undefined ? s[key] : fallback)

  const wrapStyle = {
    background: t('pageBg', '#ffffff'),
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    color: t('textColor', '#222'),
    minHeight: '100%',
    transition: 'all 0.4s ease',
    position: 'relative',
    overflow: 'hidden',
    ...(s.wrapExtra || {}),
  }

  const navStyle = {
    background: t('navBg', '#808080'),
    padding: t('navPadding', '8px 16px'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'all 0.4s ease',
    ...(s.navExtra || {}),
  }

  const navLinkStyle = {
    color: t('navLinkColor', '#fff'),
    textDecoration: 'none',
    fontSize: t('navFontSize', '14px'),
    marginRight: '18px',
    fontWeight: t('navFontWeight', '400'),
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    transition: 'all 0.4s ease',
    ...(s.navLinkExtra || {}),
  }

  const heroStyle = {
    padding: t('heroPadding', '20px 16px'),
    background: t('heroBg', '#f0f0f0'),
    borderBottom: t('heroBorder', '2px solid #003399'),
    transition: 'all 0.4s ease',
    ...(s.heroExtra || {}),
  }

  const heroTitleStyle = {
    fontSize: t('heroTitleSize', '22px'),
    fontWeight: 'bold',
    color: t('heroTitleColor', '#003399'),
    marginBottom: '6px',
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    transition: 'all 0.4s ease',
    ...(s.heroTitleExtra || {}),
  }

  const sectionStyle = {
    padding: t('sectionPadding', '16px'),
    transition: 'all 0.4s ease',
    ...(s.sectionExtra || {}),
  }

  const cardStyle = {
    background: t('cardBg', '#fff'),
    border: t('cardBorder', '1px solid #ccc'),
    borderRadius: t('cardRadius', '0px'),
    padding: t('cardPadding', '14px'),
    marginBottom: '12px',
    transition: 'all 0.4s ease',
    ...(s.cardExtra || {}),
  }

  const cardTitleStyle = {
    fontSize: t('cardTitleSize', '16px'),
    fontWeight: 'bold',
    color: t('cardTitleColor', '#003399'),
    marginBottom: '6px',
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    transition: 'all 0.4s ease',
    ...(s.cardTitleExtra || {}),
  }

  const linkStyle = {
    color: t('linkColor', '#0000EE'),
    textDecoration: t('linkDecoration', 'underline'),
    transition: 'all 0.4s ease',
    ...(s.linkExtra || {}),
  }

  const sectionTitleStyle = {
    fontSize: t('sectionTitleSize', '18px'),
    fontWeight: 'bold',
    color: t('sectionTitleColor', '#003399'),
    marginBottom: '12px',
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    transition: 'all 0.4s ease',
    ...(s.sectionTitleExtra || {}),
  }

  const inputStyle = {
    width: '100%',
    padding: t('inputPadding', '6px 8px'),
    border: t('inputBorder', '1px solid #999'),
    borderRadius: t('inputRadius', '0px'),
    marginBottom: '10px',
    background: t('inputBg', '#fff'),
    color: t('inputColor', '#222'),
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    fontSize: '13px',
    outline: 'none',
    transition: 'all 0.4s ease',
    ...(s.inputExtra || {}),
  }

  const btnStyle = {
    padding: t('btnPadding', '8px 20px'),
    background: t('btnBg', '#003399'),
    color: t('btnColor', '#fff'),
    border: t('btnBorder', 'none'),
    borderRadius: t('btnRadius', '0px'),
    fontFamily: t('fontFamily', "'Times New Roman', serif"),
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.4s ease',
    ...(s.btnExtra || {}),
  }

  const footerStyle = {
    padding: '14px 16px',
    background: t('footerBg', '#808080'),
    color: t('footerColor', '#fff'),
    fontSize: '12px',
    textAlign: 'center',
    transition: 'all 0.4s ease',
    ...(s.footerExtra || {}),
  }

  const listStyle = {
    paddingLeft: '20px',
    marginBottom: '10px',
    lineHeight: '1.8',
    fontSize: '14px',
    transition: 'all 0.4s ease',
    ...(s.listExtra || {}),
  }

  return (
    <div style={wrapStyle}>
      {s.bgOverlay && <div style={s.bgOverlay}></div>}

      {/* Navbar */}
      <nav style={navStyle}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span style={{ ...navLinkStyle, fontWeight: 'bold', fontSize: t('navLogoSize', '16px') }}>
            🏛️ City of Springfield
          </span>
        </div>
        <div>
          <a style={navLinkStyle} href="#">Home</a>
          <a style={navLinkStyle} href="#">Services</a>
          <a style={navLinkStyle} href="#">Departments</a>
          <a style={navLinkStyle} href="#">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <div style={heroStyle}>
        <h1 style={heroTitleStyle}>Welcome to the City of Springfield</h1>
        <p style={{ fontSize: '14px', lineHeight: '1.6', color: t('heroTextColor', '#333'), transition: 'all 0.4s ease' }}>
          Official website of the Municipal Government. Access public services, utility payments, 
          permits, and community resources. Serving residents since 1923.
        </p>
      </div>

      {/* Notice Board */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>📋 Public Notices</h2>
        <div style={cardStyle}>
          <h3 style={cardTitleStyle}>Water Main Repair Schedule</h3>
          <p style={{ fontSize: '13px', lineHeight: '1.5', color: t('cardTextColor', '#444') }}>
            Scheduled maintenance on Oak Street water main. Expect reduced pressure from Feb 15-20.
          </p>
          <a style={linkStyle} href="#">Read full notice →</a>
        </div>
        <div style={cardStyle}>
          <h3 style={cardTitleStyle}>Town Hall Meeting — March 5</h3>
          <p style={{ fontSize: '13px', lineHeight: '1.5', color: t('cardTextColor', '#444') }}>
            Public hearing on the proposed 2026 budget. All residents are encouraged to attend.
          </p>
          <a style={linkStyle} href="#">View agenda →</a>
        </div>
        <div style={cardStyle}>
          <h3 style={cardTitleStyle}>New Recycling Guidelines</h3>
          <p style={{ fontSize: '13px', lineHeight: '1.5', color: t('cardTextColor', '#444') }}>
            Updated recycling program begins April 1. Download the new sorting guide.
          </p>
          <a style={linkStyle} href="#">Download PDF →</a>
        </div>
      </div>

      {/* Quick Links */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Quick Links</h2>
        <ul style={listStyle}>
          <li><a style={linkStyle} href="#">Pay Utility Bills Online</a></li>
          <li><a style={linkStyle} href="#">Apply for Building Permits</a></li>
          <li><a style={linkStyle} href="#">Report a Pothole</a></li>
          <li><a style={linkStyle} href="#">Parks & Recreation Schedule</a></li>
          <li><a style={linkStyle} href="#">Public Library Catalog</a></li>
        </ul>
      </div>

      {/* Contact Form */}
      <div style={{ ...sectionStyle, background: t('formBg', '#f9f9f9'), borderTop: t('formBorder', '1px solid #ddd') }}>
        <h2 style={sectionTitleStyle}>Contact Us</h2>
        <div style={{ maxWidth: '400px' }}>
          <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: t('labelColor', '#555') }}>Full Name</label>
          <input style={inputStyle} type="text" placeholder="Enter your name" />

          <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: t('labelColor', '#555') }}>Email Address</label>
          <input style={inputStyle} type="email" placeholder="Enter your email" />

          <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: t('labelColor', '#555') }}>Message</label>
          <textarea style={{ ...inputStyle, height: '70px', resize: 'none' }} placeholder="How can we help?" />

          <button style={btnStyle}>Submit</button>
        </div>
      </div>

      {/* Footer */}
      <footer style={footerStyle}>
        © 2026 City of Springfield | 123 Main Street | (555) 123-4567 | springfield.gov
      </footer>
    </div>
  )
}
