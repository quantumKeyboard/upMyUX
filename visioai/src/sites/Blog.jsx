import React from 'react'

export default function Blog({ styleConfig, customCSS }) {
  const s = styleConfig || {}
  const t = (key, fallback) => (s[key] !== undefined ? s[key] : fallback)

  const wrapStyle = {
    background: t('pageBg', '#ffffff'),
    fontFamily: t('fontFamily', "serif"),
    color: t('textColor', '#222'),
    minHeight: '100%',
    transition: 'all 0.4s ease',
    position: 'relative',
    overflow: 'hidden',
    ...(s.wrapExtra || {}),
  }

  const navStyle = {
    background: t('navBg', '#fff'),
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: t('navBorder', '1px solid #eee'),
    transition: 'all 0.4s ease',
    ...(s.navExtra || {}),
  }

  const navLinkStyle = {
    color: t('navLinkColor', '#333'),
    textDecoration: 'none',
    fontSize: '14px',
    marginRight: '16px',
    fontFamily: t('fontFamily', "serif"),
    transition: 'all 0.4s ease',
    ...(s.navLinkExtra || {}),
  }

  const heroStyle = {
    padding: t('heroPadding', '24px 16px'),
    transition: 'all 0.4s ease',
    ...(s.heroExtra || {}),
  }

  const heroTitleStyle = {
    fontSize: t('heroTitleSize', '28px'),
    fontWeight: 'bold',
    color: t('heroTitleColor', '#222'),
    fontFamily: t('fontFamily', "serif"),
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
    color: t('sectionTitleColor', '#222'),
    marginBottom: '14px',
    fontFamily: t('fontFamily', "serif"),
    transition: 'all 0.4s ease',
    ...(s.sectionTitleExtra || {}),
  }

  const postCardStyle = {
    background: t('cardBg', '#fff'),
    border: t('cardBorder', 'none'),
    borderBottom: t('postBorder', '1px solid #eee'),
    borderRadius: t('cardRadius', '0px'),
    padding: t('cardPadding', '16px 0'),
    transition: 'all 0.4s ease',
    ...(s.cardExtra || {}),
  }

  const postTitleStyle = {
    fontSize: '17px',
    fontWeight: 'bold',
    color: t('cardTitleColor', '#222'),
    marginBottom: '4px',
    fontFamily: t('fontFamily', "serif"),
    cursor: 'pointer',
    transition: 'all 0.4s ease',
    ...(s.cardTitleExtra || {}),
  }

  const postDateStyle = {
    fontSize: '12px',
    color: t('dateColor', '#999'),
    marginBottom: '6px',
    transition: 'all 0.4s ease',
    ...(s.dateExtra || {}),
  }

  const linkStyle = {
    color: t('linkColor', '#0066cc'),
    textDecoration: t('linkDecoration', 'none'),
    fontSize: '13px',
    transition: 'all 0.4s ease',
    ...(s.linkExtra || {}),
  }

  const aboutStyle = {
    padding: '16px',
    background: t('aboutBg', '#f9f9f9'),
    borderTop: t('aboutBorder', '1px solid #eee'),
    transition: 'all 0.4s ease',
    ...(s.aboutExtra || {}),
  }

  const footerStyle = {
    padding: '14px 16px',
    background: t('footerBg', '#fff'),
    color: t('footerColor', '#999'),
    fontSize: '12px',
    textAlign: 'center',
    borderTop: '1px solid #eee',
    transition: 'all 0.4s ease',
    ...(s.footerExtra || {}),
  }

  const posts = [
    { title: 'Getting Started with React Hooks', date: 'February 20, 2026', excerpt: 'A beginner-friendly guide to useState, useEffect, and custom hooks in React applications.' },
    { title: 'My Journey into Web Development', date: 'February 10, 2026', excerpt: 'How I transitioned from accounting to full-stack development in 12 months. The tools, resources, and mindset shifts that helped.' },
    { title: 'Building a REST API with Node.js', date: 'January 28, 2026', excerpt: 'Step-by-step tutorial on building a RESTful API using Express.js, MongoDB, and proper authentication.' },
    { title: 'CSS Grid vs Flexbox: When to Use Which', date: 'January 15, 2026', excerpt: 'A practical comparison of CSS Grid and Flexbox layout systems with real-world examples.' },
    { title: 'Deploying to the Cloud: A Beginner\'s Guide', date: 'January 5, 2026', excerpt: 'Overview of cloud deployment options including Vercel, Netlify, AWS, and Railway.' },
  ]

  return (
    <div style={wrapStyle}>
      {s.bgOverlay && <div style={s.bgOverlay}></div>}

      {/* Navbar */}
      <nav style={navStyle}>
        <span style={{ ...navLinkStyle, fontWeight: 'bold', fontSize: '20px' }}>📝 John's Blog</span>
        <div>
          <a style={navLinkStyle} href="#">Home</a>
          <a style={navLinkStyle} href="#">Blog</a>
          <a style={navLinkStyle} href="#">Projects</a>
          <a style={navLinkStyle} href="#">About</a>
        </div>
      </nav>

      {/* Hero */}
      <div style={heroStyle}>
        <h1 style={heroTitleStyle}>Hello, I'm John 👋</h1>
        <p style={{ fontSize: '15px', color: t('heroTextColor', '#666'), marginTop: '8px', lineHeight: '1.6', transition: 'all 0.4s ease' }}>
          Full-stack developer, lifelong learner, and occasional writer. I blog about web development,
          technology, and the things I learn along the way.
        </p>
      </div>

      {/* Blog Posts */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Recent Posts</h2>
        {posts.map((post, i) => (
          <div key={i} style={postCardStyle}>
            <h3 style={postTitleStyle}>{post.title}</h3>
            <p style={postDateStyle}>{post.date}</p>
            <p style={{ fontSize: '14px', color: t('cardTextColor', '#555'), lineHeight: '1.6', marginBottom: '6px' }}>
              {post.excerpt}
            </p>
            <a style={linkStyle} href="#">Read more →</a>
          </div>
        ))}
      </div>

      {/* About Section */}
      <div style={aboutStyle}>
        <h2 style={sectionTitleStyle}>About Me</h2>
        <p style={{ fontSize: '14px', color: t('aboutTextColor', '#555'), lineHeight: '1.7' }}>
          I'm a self-taught developer based in Portland, OR. I love building things for the web
          and sharing what I learn. When I'm not coding, you'll find me hiking, reading sci-fi novels, 
          or experimenting with new recipes in the kitchen.
        </p>
        <div style={{ marginTop: '12px', display: 'flex', gap: '12px' }}>
          <a style={linkStyle} href="#">GitHub</a>
          <a style={linkStyle} href="#">Twitter</a>
          <a style={linkStyle} href="#">LinkedIn</a>
        </div>
      </div>

      {/* Footer */}
      <footer style={footerStyle}>
        © 2026 John's Blog | Built with React | john@example.com
      </footer>
    </div>
  )
}
