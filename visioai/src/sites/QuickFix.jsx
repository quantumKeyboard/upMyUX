import React from 'react'

export default function QuickFix({ styleConfig, customCSS }) {
  const s = styleConfig || {}
  const t = (key, fallback) => (s[key] !== undefined ? s[key] : fallback)

  const wrapStyle = {
    background: t('pageBg', '#fff8e1'),
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    color: t('textColor', '#222'),
    minHeight: '100%',
    transition: 'all 0.4s ease',
    position: 'relative',
    overflow: 'hidden',
    ...(s.wrapExtra || {}),
  }

  const bannerStyle = {
    background: t('bannerBg', '#ff0000'),
    color: t('bannerColor', '#fff'),
    padding: '10px 16px',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: t('bannerFontSize', '18px'),
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    letterSpacing: '1px',
    transition: 'all 0.4s ease',
    ...(s.bannerExtra || {}),
  }

  const navStyle = {
    background: t('navBg', '#cc0000'),
    padding: '8px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    transition: 'all 0.4s ease',
    ...(s.navExtra || {}),
  }

  const navLinkStyle = {
    color: t('navLinkColor', '#ffff00'),
    textDecoration: 'none',
    fontSize: '14px',
    marginRight: '16px',
    fontWeight: 'bold',
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.navLinkExtra || {}),
  }

  const heroStyle = {
    padding: t('heroPadding', '24px 16px'),
    background: t('heroBg', '#ffeb3b'),
    textAlign: 'center',
    borderBottom: t('heroBorder', '4px solid #ff0000'),
    transition: 'all 0.4s ease',
    ...(s.heroExtra || {}),
  }

  const heroTitleStyle = {
    fontSize: t('heroTitleSize', '28px'),
    color: t('heroTitleColor', '#cc0000'),
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.heroTitleExtra || {}),
  }

  const sectionStyle = {
    padding: t('sectionPadding', '16px'),
    transition: 'all 0.4s ease',
    ...(s.sectionExtra || {}),
  }

  const sectionTitleStyle = {
    fontSize: t('sectionTitleSize', '20px'),
    fontWeight: 'bold',
    color: t('sectionTitleColor', '#cc0000'),
    marginBottom: '12px',
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.sectionTitleExtra || {}),
  }

  const serviceCardStyle = {
    background: t('cardBg', '#fff'),
    border: t('cardBorder', '2px solid #ff0000'),
    borderRadius: t('cardRadius', '4px'),
    padding: t('cardPadding', '14px'),
    marginBottom: '12px',
    transition: 'all 0.4s ease',
    ...(s.cardExtra || {}),
  }

  const cardTitleStyle = {
    fontSize: '16px',
    fontWeight: 'bold',
    color: t('cardTitleColor', '#cc0000'),
    marginBottom: '6px',
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.cardTitleExtra || {}),
  }

  const btnStyle = {
    padding: '10px 24px',
    background: t('btnBg', '#ff0000'),
    color: t('btnColor', '#ffff00'),
    border: t('btnBorder', '3px solid #cc0000'),
    borderRadius: t('btnRadius', '4px'),
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.4s ease',
    ...(s.btnExtra || {}),
  }

  const inputStyle = {
    width: '100%',
    padding: '8px',
    border: t('inputBorder', '2px solid #cc0000'),
    borderRadius: t('inputRadius', '4px'),
    marginBottom: '10px',
    background: t('inputBg', '#fff'),
    color: t('inputColor', '#222'),
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    fontSize: '13px',
    outline: 'none',
    transition: 'all 0.4s ease',
    ...(s.inputExtra || {}),
  }

  const footerStyle = {
    padding: '14px 16px',
    background: t('footerBg', '#cc0000'),
    color: t('footerColor', '#ffff00'),
    fontSize: '13px',
    textAlign: 'center',
    fontFamily: t('fontFamily', "'Comic Sans MS', 'Arial', sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.footerExtra || {}),
  }

  const services = [
    { name: '🔧 Emergency Repairs', desc: '24/7 emergency plumbing, burst pipes, flooding' },
    { name: '🚿 Drain Cleaning', desc: 'Professional drain cleaning and unclogging' },
    { name: '🚰 Water Heater Install', desc: 'New water heater installation and repair' },
    { name: '🛁 Bathroom Renovation', desc: 'Full bathroom plumbing and fixtures' },
    { name: '🏠 Pipe Inspection', desc: 'Camera inspection and leak detection' },
  ]

  return (
    <div style={wrapStyle}>
      {s.bgOverlay && <div style={s.bgOverlay}></div>}

      {/* Emergency Banner */}
      <div style={bannerStyle}>
        🚨 EMERGENCY? CALL NOW: (555) 999-PIPE 🚨
      </div>

      {/* Navbar */}
      <nav style={navStyle}>
        <span style={{ ...navLinkStyle, fontSize: '18px' }}>🔧 QuickFix Plumbing</span>
        <div>
          <a style={navLinkStyle} href="#">Home</a>
          <a style={navLinkStyle} href="#">Services</a>
          <a style={navLinkStyle} href="#">Pricing</a>
          <a style={navLinkStyle} href="#">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <div style={heroStyle}>
        <h1 style={heroTitleStyle}>🔧 Your Local Plumbing Experts!</h1>
        <p style={{ fontSize: '15px', color: t('heroTextColor', '#333'), marginTop: '8px', fontFamily: t('fontFamily', "'Comic Sans MS'"), transition: 'all 0.4s ease' }}>
          Fast, reliable, and affordable plumbing services for homes and businesses.
          We fix it right the first time — GUARANTEED!
        </p>
        <button style={{ ...btnStyle, marginTop: '14px', fontSize: '18px' }}>
          📞 Get a Free Quote!
        </button>
      </div>

      {/* Services */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Our Services</h2>
        {services.map((svc, i) => (
          <div key={i} style={serviceCardStyle}>
            <h3 style={cardTitleStyle}>{svc.name}</h3>
            <p style={{ fontSize: '13px', color: t('cardTextColor', '#555'), lineHeight: '1.5' }}>{svc.desc}</p>
          </div>
        ))}
      </div>

      {/* Testimonial */}
      <div style={{ ...sectionStyle, background: t('testimonialBg', '#fff3cd'), borderTop: t('testimonialBorder', '2px solid #ff0000') }}>
        <h2 style={sectionTitleStyle}>⭐ Customer Reviews</h2>
        <div style={serviceCardStyle}>
          <p style={{ fontSize: '14px', fontStyle: 'italic', color: t('cardTextColor', '#555') }}>
            "QuickFix saved us when our basement flooded at 2 AM! They arrived in 30 minutes. Best plumber in town!"
          </p>
          <p style={{ fontSize: '12px', marginTop: '6px', color: t('cardTextColor', '#888') }}>— Sarah M., Springfield</p>
        </div>
        <div style={serviceCardStyle}>
          <p style={{ fontSize: '14px', fontStyle: 'italic', color: t('cardTextColor', '#555') }}>
            "Very professional and honest pricing. Fixed our kitchen sink in no time."
          </p>
          <p style={{ fontSize: '12px', marginTop: '6px', color: t('cardTextColor', '#888') }}>— Tom R., Shelbyville</p>
        </div>
      </div>

      {/* Contact Form */}
      <div style={{ ...sectionStyle, borderTop: t('formBorder', '2px solid #ff0000') }}>
        <h2 style={sectionTitleStyle}>📞 Request a Call Back</h2>
        <div style={{ maxWidth: '400px' }}>
          <input style={inputStyle} type="text" placeholder="Your Name" />
          <input style={inputStyle} type="tel" placeholder="Phone Number" />
          <input style={inputStyle} type="text" placeholder="Describe your issue" />
          <button style={btnStyle}>Request Call Back</button>
        </div>
      </div>

      {/* Footer */}
      <footer style={footerStyle}>
        QuickFix Plumbing © 2026 | Licensed & Insured | (555) 999-PIPE | Springfield, IL
      </footer>
    </div>
  )
}
