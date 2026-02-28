import React from 'react'

export default function ShopBasic({ styleConfig, customCSS }) {
  const s = styleConfig || {}
  const t = (key, fallback) => (s[key] !== undefined ? s[key] : fallback)

  const wrapStyle = {
    background: t('pageBg', '#ffffff'),
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    color: t('textColor', '#222'),
    minHeight: '100%',
    transition: 'all 0.4s ease',
    position: 'relative',
    overflow: 'hidden',
    ...(s.wrapExtra || {}),
  }

  const navStyle = {
    background: t('navBg', '#f5f5f5'),
    padding: '10px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: t('navBorder', '1px solid #ddd'),
    transition: 'all 0.4s ease',
    ...(s.navExtra || {}),
  }

  const navLinkStyle = {
    color: t('navLinkColor', '#333'),
    textDecoration: 'none',
    fontSize: '14px',
    marginRight: '16px',
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.navLinkExtra || {}),
  }

  const heroStyle = {
    padding: t('heroPadding', '20px 16px'),
    background: t('heroBg', '#fff'),
    borderBottom: t('heroBorder', '1px solid #eee'),
    transition: 'all 0.4s ease',
    ...(s.heroExtra || {}),
  }

  const heroTitleStyle = {
    fontSize: t('heroTitleSize', '24px'),
    fontWeight: 'bold',
    color: t('heroTitleColor', '#222'),
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.heroTitleExtra || {}),
  }

  const sectionStyle = {
    padding: t('sectionPadding', '16px'),
    transition: 'all 0.4s ease',
    ...(s.sectionExtra || {}),
  }

  const sectionTitleStyle = {
    fontSize: t('sectionTitleSize', '18px'),
    fontWeight: 'bold',
    color: t('sectionTitleColor', '#222'),
    marginBottom: '14px',
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.sectionTitleExtra || {}),
  }

  const productGridStyle = {
    display: 'grid',
    gridTemplateColumns: t('gridCols', 'repeat(3, 1fr)'),
    gap: t('gridGap', '12px'),
    transition: 'all 0.4s ease',
    ...(s.gridExtra || {}),
  }

  const productCardStyle = {
    background: t('cardBg', '#fff'),
    border: t('cardBorder', '1px solid #000'),
    borderRadius: t('cardRadius', '0px'),
    padding: t('cardPadding', '12px'),
    textAlign: 'center',
    transition: 'all 0.4s ease',
    ...(s.cardExtra || {}),
  }

  const productImgStyle = {
    width: '100%',
    height: t('imgHeight', '100px'),
    background: t('imgBg', '#e0e0e0'),
    marginBottom: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32px',
    borderRadius: t('imgRadius', '0px'),
    transition: 'all 0.4s ease',
    ...(s.imgExtra || {}),
  }

  const priceStyle = {
    fontSize: t('priceSize', '16px'),
    fontWeight: 'bold',
    color: t('priceColor', '#222'),
    marginBottom: '8px',
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.priceExtra || {}),
  }

  const cartBtnStyle = {
    padding: '8px 16px',
    background: t('btnBg', '#808080'),
    color: t('btnColor', '#fff'),
    border: t('btnBorder', 'none'),
    borderRadius: t('btnRadius', '0px'),
    fontSize: '13px',
    cursor: 'pointer',
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    width: '100%',
    transition: 'all 0.4s ease',
    ...(s.btnExtra || {}),
  }

  const footerStyle = {
    padding: '14px 16px',
    background: t('footerBg', '#f5f5f5'),
    color: t('footerColor', '#666'),
    fontSize: '12px',
    textAlign: 'center',
    borderTop: '1px solid #ddd',
    transition: 'all 0.4s ease',
    ...(s.footerExtra || {}),
  }

  const cardTitleStyle = {
    fontSize: '14px',
    fontWeight: 'bold',
    color: t('cardTitleColor', '#222'),
    marginBottom: '4px',
    fontFamily: t('fontFamily', "Arial, sans-serif"),
    transition: 'all 0.4s ease',
    ...(s.cardTitleExtra || {}),
  }

  const products = [
    { name: 'Wireless Headphones', price: '$29.99', emoji: '🎧' },
    { name: 'USB-C Cable', price: '$9.99', emoji: '🔌' },
    { name: 'Phone Case', price: '$14.99', emoji: '📱' },
    { name: 'Desk Lamp', price: '$24.99', emoji: '💡' },
    { name: 'Mechanical Keyboard', price: '$79.99', emoji: '⌨️' },
    { name: 'Mouse Pad', price: '$12.99', emoji: '🖱️' },
  ]

  return (
    <div style={wrapStyle}>
      {s.bgOverlay && <div style={s.bgOverlay}></div>}

      {/* Navbar */}
      <nav style={navStyle}>
        <span style={{ ...navLinkStyle, fontWeight: 'bold', fontSize: '18px' }}>🛒 ShopBasic</span>
        <div>
          <a style={navLinkStyle} href="#">Home</a>
          <a style={navLinkStyle} href="#">Products</a>
          <a style={navLinkStyle} href="#">Deals</a>
          <a style={navLinkStyle} href="#">Cart (0)</a>
        </div>
      </nav>

      {/* Hero */}
      <div style={heroStyle}>
        <h1 style={heroTitleStyle}>Shop Our Latest Products</h1>
        <p style={{ fontSize: '14px', color: t('heroTextColor', '#666'), marginTop: '6px', transition: 'all 0.4s ease' }}>
          Find great deals on electronics, accessories, and more.
        </p>
      </div>

      {/* Products */}
      <div style={sectionStyle}>
        <h2 style={sectionTitleStyle}>Featured Products</h2>
        <div style={productGridStyle}>
          {products.map((product, i) => (
            <div key={i} style={productCardStyle}>
              <div style={productImgStyle}>{product.emoji}</div>
              <h3 style={cardTitleStyle}>{product.name}</h3>
              <p style={priceStyle}>{product.price}</p>
              <button style={cartBtnStyle}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ ...sectionStyle, background: t('catBg', '#f9f9f9'), borderTop: t('catBorder', '1px solid #eee') }}>
        <h2 style={sectionTitleStyle}>Browse Categories</h2>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {['Electronics', 'Accessories', 'Home & Office', 'Gaming'].map((cat, i) => (
            <span key={i} style={{
              padding: '8px 16px',
              background: t('chipBg', '#e0e0e0'),
              borderRadius: t('chipRadius', '4px'),
              fontSize: '13px',
              color: t('chipColor', '#333'),
              cursor: 'pointer',
              transition: 'all 0.4s ease',
              ...(s.chipExtra || {}),
            }}>{cat}</span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer style={footerStyle}>
        ShopBasic © 2026 | Free shipping on orders over $50 | support@shopbasic.com
      </footer>
    </div>
  )
}
