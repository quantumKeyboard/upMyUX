// Smart keyword parser for custom AI instructions
// Extracts colors, moods, and features from natural language to build style configs

const COLOR_KEYWORDS = {
  red: '#e53935', blue: '#1e88e5', green: '#43a047', purple: '#8e24aa',
  pink: '#ec407a', orange: '#fb8c00', yellow: '#fdd835', teal: '#00897b',
  cyan: '#00acc1', indigo: '#3949ab', navy: '#1a237e', gold: '#f9a825',
  coral: '#ff7043', mint: '#66bb6a', lavender: '#ab47bc', crimson: '#c62828',
  sky: '#42a5f5', lime: '#9ccc65', rose: '#f06292', amber: '#ffb300',
  violet: '#7c4dff', slate: '#546e7a', charcoal: '#37474f',
}

const MOOD_KEYWORDS = {
  professional: ['professional', 'corporate', 'business', 'formal', 'enterprise'],
  playful: ['playful', 'fun', 'bright', 'colorful', 'cheerful', 'vibrant'],
  elegant: ['elegant', 'luxury', 'premium', 'sophisticated', 'refined'],
  dark: ['dark', 'night', 'shadow', 'midnight', 'noir', 'dark mode'],
  warm: ['warm', 'cozy', 'welcoming', 'friendly', 'earthy'],
  modern: ['modern', 'contemporary', 'sleek', 'cutting-edge', 'innovative'],
  futuristic: ['futuristic', 'sci-fi', 'cyber', 'neon', 'tech', 'digital'],
  clean: ['clean', 'simple', 'minimal', 'whitespace', 'minimalist'],
  bold: ['bold', 'strong', 'powerful', 'impactful', 'dramatic'],
  retro: ['retro', 'vintage', 'classic', 'nostalgic', 'old-school', '80s', '90s'],
}

const FEATURE_KEYWORDS = {
  rounded: ['rounded', 'round corners', 'soft corners', 'pill'],
  sharp: ['sharp', 'angular', 'square', 'crisp'],
  gradient: ['gradient', 'gradients', 'color fade'],
  shadow: ['shadow', 'shadows', 'depth', 'elevated', '3d'],
  glass: ['glass', 'frosted', 'translucent', 'blur', 'glassmorphism'],
  serif: ['serif', 'traditional', 'georgia', 'times'],
  sansserif: ['sans-serif', 'sans serif', 'helvetica', 'inter'],
  monospace: ['monospace', 'code', 'terminal', 'mono', 'courier'],
  large: ['large text', 'big font', 'bigger', 'readable', 'large'],
  compact: ['compact', 'dense', 'tight'],
  spacious: ['spacious', 'airy', 'breathing', 'generous', 'padded'],
}

function detectColors(text) {
  const found = []
  for (const [name, hex] of Object.entries(COLOR_KEYWORDS)) {
    if (new RegExp(`\\b${name}\\b`).test(text)) {
      found.push({ name, hex })
    }
  }
  const hexMatch = text.match(/#[0-9a-f]{3,8}/gi)
  if (hexMatch) hexMatch.forEach(h => found.push({ name: h, hex: h }))
  return { names: found.map(f => f.name), primary: found[0]?.hex, secondary: found[1]?.hex, all: found }
}

function detectMood(text) {
  const found = []
  for (const [mood, keywords] of Object.entries(MOOD_KEYWORDS)) {
    for (const kw of keywords) {
      if (text.includes(kw)) { found.push(mood); break }
    }
  }
  return { names: found, primary: found[0] || 'modern' }
}

function detectFeatures(text) {
  const found = []
  for (const [feature, keywords] of Object.entries(FEATURE_KEYWORDS)) {
    for (const kw of keywords) {
      if (text.includes(kw)) { found.push(feature); break }
    }
  }
  return { names: found, list: found }
}

function adjustColor(hex, amount) {
  hex = hex.replace('#', '')
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('')
  const r = Math.min(255, Math.max(0, parseInt(hex.substr(0, 2), 16) + amount))
  const g = Math.min(255, Math.max(0, parseInt(hex.substr(2, 2), 16) + amount))
  const b = Math.min(255, Math.max(0, parseInt(hex.substr(4, 2), 16) + amount))
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}

function hexToRgba(hex, alpha) {
  hex = hex.replace('#', '')
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('')
  const r = parseInt(hex.substr(0, 2), 16)
  const g = parseInt(hex.substr(2, 2), 16)
  const b = parseInt(hex.substr(4, 2), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

// Complete mood-based style config generators
const MOOD_BASES = {
  professional: (accent) => ({
    pageBg: '#f7f8fc', wrapExtra: {},
    fontFamily: "'Inter', sans-serif", textColor: '#2d3748',
    navBg: '#1a202c', navPadding: '12px 24px', navLinkColor: '#e2e8f0',
    navFontSize: '14px', navFontWeight: '500',
    navExtra: { borderBottom: `2px solid ${accent}` }, navLinkExtra: {},
    heroBg: '#2d3748', heroPadding: '36px 28px', heroTitleSize: '28px',
    heroTitleColor: '#fff', heroTitleExtra: { fontWeight: '700' },
    heroTextColor: '#cbd5e0', heroBorder: 'none', heroExtra: {},
    sectionPadding: '24px', sectionTitleSize: '20px', sectionTitleColor: '#1a202c',
    sectionTitleExtra: { fontWeight: '600' }, sectionExtra: {},
    cardBg: '#fff', cardBorder: '1px solid #e2e8f0', cardRadius: '8px', cardPadding: '20px',
    cardExtra: { boxShadow: '0 1px 3px rgba(0,0,0,0.1)' },
    cardTitleColor: '#2d3748', cardTitleExtra: {}, cardTextColor: '#718096',
    linkColor: accent, linkDecoration: 'none', linkExtra: {},
    formBg: '#fff', formBorder: '1px solid #e2e8f0', labelColor: '#4a5568',
    inputBg: '#fff', inputBorder: '1px solid #e2e8f0', inputRadius: '6px',
    inputColor: '#2d3748', inputPadding: '10px 14px', inputExtra: {},
    btnBg: accent, btnColor: '#fff', btnRadius: '6px', btnPadding: '10px 24px',
    btnExtra: { fontWeight: '600' },
    footerBg: '#1a202c', footerColor: '#a0aec0', footerExtra: {},
  }),

  playful: (accent) => ({
    pageBg: '#fffbf5', wrapExtra: {},
    fontFamily: "'Inter', sans-serif", textColor: '#4a3728',
    navBg: `linear-gradient(135deg, ${accent}, ${adjustColor(accent, 40)})`,
    navPadding: '14px 24px', navLinkColor: '#fff', navFontSize: '15px', navFontWeight: '600',
    navExtra: { borderRadius: '0 0 16px 16px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' },
    navLinkExtra: {},
    heroBg: `linear-gradient(135deg, ${hexToRgba(accent, 0.12)}, ${hexToRgba(accent, 0.04)})`,
    heroPadding: '40px 28px', heroTitleSize: '32px', heroTitleColor: accent,
    heroTitleExtra: { fontWeight: '800' }, heroTextColor: '#6b5c4d', heroBorder: 'none',
    heroExtra: { borderRadius: '0 0 20px 20px' },
    sectionPadding: '24px', sectionTitleSize: '22px', sectionTitleColor: accent,
    sectionTitleExtra: { fontWeight: '700' }, sectionExtra: {},
    cardBg: '#fff', cardBorder: `2px solid ${hexToRgba(accent, 0.2)}`, cardRadius: '16px',
    cardPadding: '20px', cardExtra: { boxShadow: `0 4px 20px ${hexToRgba(accent, 0.1)}` },
    cardTitleColor: accent, cardTitleExtra: { fontWeight: '700' }, cardTextColor: '#6b5c4d',
    linkColor: accent, linkDecoration: 'underline', linkExtra: {},
    formBg: hexToRgba(accent, 0.04), formBorder: `2px solid ${hexToRgba(accent, 0.15)}`,
    labelColor: '#6b5c4d',
    inputBg: '#fff', inputBorder: `2px solid ${hexToRgba(accent, 0.2)}`, inputRadius: '12px',
    inputColor: '#4a3728', inputPadding: '12px 16px', inputExtra: {},
    btnBg: `linear-gradient(135deg, ${accent}, ${adjustColor(accent, 30)})`,
    btnColor: '#fff', btnRadius: '24px', btnPadding: '12px 28px',
    btnExtra: { fontWeight: '700', boxShadow: `0 4px 15px ${hexToRgba(accent, 0.3)}` },
    footerBg: '#2d2018', footerColor: '#c4a882', footerExtra: {},
  }),

  elegant: (accent) => ({
    pageBg: '#faf9f7', wrapExtra: {},
    fontFamily: "'Playfair Display', 'Georgia', serif", textColor: '#2d2d2d',
    navBg: '#1a1a1a', navPadding: '16px 28px', navLinkColor: accent,
    navFontSize: '13px', navFontWeight: '400',
    navExtra: { letterSpacing: '2px', textTransform: 'uppercase', borderBottom: `1px solid ${accent}` },
    navLinkExtra: { letterSpacing: '2px', textTransform: 'uppercase' },
    heroBg: '#1a1a1a', heroPadding: '48px 32px', heroTitleSize: '34px',
    heroTitleColor: accent,
    heroTitleExtra: { fontWeight: '400', fontStyle: 'italic', fontFamily: "'Playfair Display', serif" },
    heroTextColor: '#999', heroBorder: 'none', heroExtra: {},
    sectionPadding: '28px', sectionTitleSize: '22px', sectionTitleColor: '#1a1a1a',
    sectionTitleExtra: { fontWeight: '400', fontStyle: 'italic', fontFamily: "'Playfair Display', serif" },
    sectionExtra: {},
    cardBg: '#fff', cardBorder: `1px solid ${hexToRgba(accent, 0.25)}`, cardRadius: '4px',
    cardPadding: '24px', cardExtra: { boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    cardTitleColor: '#1a1a1a', cardTitleExtra: { fontFamily: "'Playfair Display', serif" },
    cardTextColor: '#666',
    linkColor: accent, linkDecoration: 'none',
    linkExtra: { borderBottom: `1px solid ${hexToRgba(accent, 0.3)}` },
    formBg: '#faf9f7', formBorder: `1px solid ${hexToRgba(accent, 0.2)}`, labelColor: '#666',
    inputBg: '#fff', inputBorder: '1px solid #ddd', inputRadius: '2px',
    inputColor: '#2d2d2d', inputPadding: '12px 16px', inputExtra: {},
    btnBg: accent, btnColor: '#fff', btnRadius: '2px', btnPadding: '12px 32px',
    btnExtra: { letterSpacing: '2px', textTransform: 'uppercase', fontSize: '12px' },
    footerBg: '#1a1a1a', footerColor: '#888',
    footerExtra: { borderTop: `1px solid ${accent}` },
  }),

  dark: (accent) => ({
    pageBg: '#0d1117', wrapExtra: { background: '#0d1117' },
    fontFamily: "'Inter', sans-serif", textColor: '#c9d1d9',
    navBg: '#161b22', navPadding: '12px 24px', navLinkColor: '#8b949e',
    navFontSize: '14px', navFontWeight: '500',
    navExtra: { borderBottom: '1px solid #21262d' }, navLinkExtra: {},
    heroBg: '#161b22', heroPadding: '36px 28px', heroTitleSize: '28px',
    heroTitleColor: accent, heroTitleExtra: { fontWeight: '700' },
    heroTextColor: '#8b949e', heroBorder: 'none',
    heroExtra: { borderBottom: '1px solid #21262d' },
    sectionPadding: '24px', sectionTitleSize: '20px', sectionTitleColor: '#e6edf3',
    sectionTitleExtra: { fontWeight: '600' }, sectionExtra: {},
    cardBg: '#161b22', cardBorder: '1px solid #30363d', cardRadius: '8px', cardPadding: '20px',
    cardExtra: {}, cardTitleColor: accent, cardTitleExtra: {}, cardTextColor: '#8b949e',
    linkColor: accent, linkDecoration: 'none', linkExtra: {},
    formBg: '#161b22', formBorder: '1px solid #30363d', labelColor: '#8b949e',
    inputBg: '#0d1117', inputBorder: '1px solid #30363d', inputRadius: '6px',
    inputColor: '#c9d1d9', inputPadding: '10px 14px', inputExtra: {},
    btnBg: accent, btnColor: '#fff', btnRadius: '6px', btnPadding: '10px 24px',
    btnExtra: { fontWeight: '600' },
    footerBg: '#010409', footerColor: '#484f58',
    footerExtra: { borderTop: '1px solid #21262d' },
  }),

  warm: (accent) => ({
    pageBg: '#fef9f3', wrapExtra: {},
    fontFamily: "'Georgia', serif", textColor: '#4a3728',
    navBg: '#5d3820', navPadding: '14px 24px', navLinkColor: '#f5deb3',
    navFontSize: '14px', navFontWeight: '400', navExtra: {}, navLinkExtra: {},
    heroBg: 'linear-gradient(135deg, #f5deb3, #fef3e2)', heroPadding: '36px 28px',
    heroTitleSize: '28px', heroTitleColor: '#5d3820',
    heroTitleExtra: { fontWeight: '700', fontFamily: "'Georgia', serif" },
    heroTextColor: '#7a5c3e', heroBorder: 'none', heroExtra: {},
    sectionPadding: '24px', sectionTitleSize: '20px', sectionTitleColor: '#5d3820',
    sectionTitleExtra: { fontWeight: '600' }, sectionExtra: {},
    cardBg: '#fff', cardBorder: '1px solid #f0dcc8', cardRadius: '12px', cardPadding: '20px',
    cardExtra: { boxShadow: '0 2px 10px rgba(93,56,32,0.06)' },
    cardTitleColor: '#5d3820', cardTitleExtra: {}, cardTextColor: '#7a5c3e',
    linkColor: accent || '#c0713a', linkDecoration: 'none', linkExtra: {},
    formBg: '#fef9f3', formBorder: '1px solid #f0dcc8', labelColor: '#7a5c3e',
    inputBg: '#fff', inputBorder: '1px solid #f0dcc8', inputRadius: '8px',
    inputColor: '#4a3728', inputPadding: '10px 14px', inputExtra: {},
    btnBg: accent || '#c0713a', btnColor: '#fff', btnRadius: '8px', btnPadding: '10px 24px',
    btnExtra: {},
    footerBg: '#3d2415', footerColor: '#c4a882', footerExtra: {},
  }),

  modern: (accent) => ({
    pageBg: '#fafafa', wrapExtra: {},
    fontFamily: "'Inter', sans-serif", textColor: '#333',
    navBg: '#fff', navPadding: '14px 24px', navLinkColor: '#555',
    navFontSize: '14px', navFontWeight: '500',
    navExtra: { borderBottom: '1px solid #eee', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
    navLinkExtra: {},
    heroBg: `linear-gradient(135deg, ${accent}, ${adjustColor(accent, 40)})`,
    heroPadding: '40px 28px', heroTitleSize: '30px', heroTitleColor: '#fff',
    heroTitleExtra: { fontWeight: '700' }, heroTextColor: 'rgba(255,255,255,0.85)',
    heroBorder: 'none', heroExtra: {},
    sectionPadding: '24px', sectionTitleSize: '20px', sectionTitleColor: '#222',
    sectionTitleExtra: { fontWeight: '600' }, sectionExtra: {},
    cardBg: '#fff', cardBorder: '1px solid #eee', cardRadius: '12px', cardPadding: '20px',
    cardExtra: { boxShadow: '0 2px 10px rgba(0,0,0,0.05)' },
    cardTitleColor: '#222', cardTitleExtra: {}, cardTextColor: '#666',
    linkColor: accent, linkDecoration: 'none', linkExtra: {},
    formBg: '#fff', formBorder: '1px solid #eee', labelColor: '#666',
    inputBg: '#f8f8f8', inputBorder: '1px solid #ddd', inputRadius: '8px',
    inputColor: '#333', inputPadding: '10px 14px', inputExtra: {},
    btnBg: accent, btnColor: '#fff', btnRadius: '8px', btnPadding: '10px 24px',
    btnExtra: { fontWeight: '600' },
    footerBg: '#222', footerColor: '#999', footerExtra: {},
  }),

  futuristic: (accent) => ({
    pageBg: '#0a0a1a', wrapExtra: { background: 'linear-gradient(180deg, #0a0a1a, #12122e)' },
    fontFamily: "'Inter', sans-serif", textColor: '#e0e0ff',
    navBg: 'rgba(10,10,30,0.8)', navPadding: '12px 24px', navLinkColor: accent,
    navFontSize: '13px', navFontWeight: '500',
    navExtra: { backdropFilter: 'blur(20px)', borderBottom: `1px solid ${hexToRgba(accent, 0.3)}` },
    navLinkExtra: { textTransform: 'uppercase', letterSpacing: '1px' },
    heroBg: `linear-gradient(135deg, ${hexToRgba(accent, 0.12)}, rgba(0,0,0,0))`,
    heroPadding: '40px 28px', heroTitleSize: '30px', heroTitleColor: accent,
    heroTitleExtra: { fontWeight: '700', textShadow: `0 0 30px ${hexToRgba(accent, 0.4)}` },
    heroTextColor: '#8888aa', heroBorder: 'none',
    heroExtra: { borderBottom: `1px solid ${hexToRgba(accent, 0.15)}` },
    sectionPadding: '24px', sectionTitleSize: '20px', sectionTitleColor: accent,
    sectionTitleExtra: { fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' },
    sectionExtra: {},
    cardBg: hexToRgba(accent, 0.05), cardBorder: `1px solid ${hexToRgba(accent, 0.2)}`,
    cardRadius: '8px', cardPadding: '20px',
    cardExtra: { backdropFilter: 'blur(10px)', boxShadow: `0 0 20px ${hexToRgba(accent, 0.1)}` },
    cardTitleColor: accent, cardTitleExtra: {}, cardTextColor: '#8888aa',
    linkColor: accent, linkDecoration: 'none',
    linkExtra: { textShadow: `0 0 10px ${hexToRgba(accent, 0.3)}` },
    formBg: hexToRgba(accent, 0.04), formBorder: `1px solid ${hexToRgba(accent, 0.15)}`,
    labelColor: '#8888aa',
    inputBg: 'rgba(0,0,0,0.3)', inputBorder: `1px solid ${hexToRgba(accent, 0.2)}`,
    inputRadius: '4px', inputColor: '#e0e0ff', inputPadding: '10px 14px', inputExtra: {},
    btnBg: `linear-gradient(135deg, ${accent}, ${adjustColor(accent, -30)})`,
    btnColor: '#fff', btnRadius: '4px', btnPadding: '10px 24px',
    btnExtra: { boxShadow: `0 0 20px ${hexToRgba(accent, 0.3)}`, textTransform: 'uppercase', letterSpacing: '1px' },
    footerBg: '#050510', footerColor: '#555577',
    footerExtra: { borderTop: `1px solid ${hexToRgba(accent, 0.15)}` },
  }),

  clean: (accent) => ({
    pageBg: '#fff', wrapExtra: {},
    fontFamily: "'Inter', sans-serif", textColor: '#333',
    navBg: '#fff', navPadding: '16px 28px', navLinkColor: '#666',
    navFontSize: '14px', navFontWeight: '400',
    navExtra: { borderBottom: '1px solid #f0f0f0' }, navLinkExtra: {},
    heroBg: '#fafafa', heroPadding: '48px 32px', heroTitleSize: '32px',
    heroTitleColor: '#111',
    heroTitleExtra: { fontWeight: '300', letterSpacing: '-0.5px' },
    heroTextColor: '#888', heroBorder: 'none', heroExtra: {},
    sectionPadding: '28px', sectionTitleSize: '18px', sectionTitleColor: '#111',
    sectionTitleExtra: { fontWeight: '500' }, sectionExtra: {},
    cardBg: '#fff', cardBorder: '1px solid #f0f0f0', cardRadius: '6px', cardPadding: '24px',
    cardExtra: {}, cardTitleColor: '#111', cardTitleExtra: {}, cardTextColor: '#888',
    linkColor: accent, linkDecoration: 'none', linkExtra: {},
    formBg: '#fafafa', formBorder: '1px solid #eee', labelColor: '#888',
    inputBg: '#fff', inputBorder: '1px solid #ddd', inputRadius: '4px',
    inputColor: '#333', inputPadding: '12px 16px', inputExtra: {},
    btnBg: '#111', btnColor: '#fff', btnRadius: '4px', btnPadding: '12px 28px',
    btnExtra: { fontWeight: '500' },
    footerBg: '#fafafa', footerColor: '#999', footerExtra: { borderTop: '1px solid #eee' },
  }),

  bold: (accent) => ({
    pageBg: '#111', wrapExtra: { background: '#111' },
    fontFamily: "'Inter', sans-serif", textColor: '#fff',
    navBg: accent, navPadding: '14px 24px', navLinkColor: '#fff',
    navFontSize: '15px', navFontWeight: '700', navExtra: {},
    navLinkExtra: { textTransform: 'uppercase', letterSpacing: '1px' },
    heroBg: '#000', heroPadding: '48px 28px', heroTitleSize: '36px', heroTitleColor: accent,
    heroTitleExtra: { fontWeight: '900', textTransform: 'uppercase', letterSpacing: '-1px' },
    heroTextColor: '#aaa', heroBorder: 'none',
    heroExtra: { borderBottom: `4px solid ${accent}` },
    sectionPadding: '24px', sectionTitleSize: '22px', sectionTitleColor: '#fff',
    sectionTitleExtra: { fontWeight: '700', textTransform: 'uppercase' }, sectionExtra: {},
    cardBg: '#1a1a1a', cardBorder: `2px solid ${hexToRgba(accent, 0.3)}`,
    cardRadius: '0', cardPadding: '20px', cardExtra: {},
    cardTitleColor: accent, cardTitleExtra: { fontWeight: '700', textTransform: 'uppercase' },
    cardTextColor: '#999',
    linkColor: accent, linkDecoration: 'underline', linkExtra: {},
    formBg: '#1a1a1a', formBorder: `2px solid ${hexToRgba(accent, 0.3)}`, labelColor: '#999',
    inputBg: '#000', inputBorder: `2px solid ${hexToRgba(accent, 0.3)}`, inputRadius: '0',
    inputColor: '#fff', inputPadding: '12px 16px', inputExtra: {},
    btnBg: accent, btnColor: '#fff', btnRadius: '0', btnPadding: '14px 32px',
    btnExtra: { fontWeight: '800', textTransform: 'uppercase', letterSpacing: '2px' },
    footerBg: '#000', footerColor: '#555', footerExtra: { borderTop: `2px solid ${accent}` },
  }),

  retro: (accent) => ({
    pageBg: '#1a0520', wrapExtra: { background: 'linear-gradient(180deg, #1a0520, #0a0a2e)' },
    fontFamily: "'VT323', 'Courier New', monospace", textColor: '#ff2d95',
    navBg: 'rgba(0,0,0,0.5)', navPadding: '10px 20px', navLinkColor: '#00ffff',
    navFontSize: '16px', navFontWeight: '400',
    navExtra: { borderBottom: '2px solid #ff2d95' },
    navLinkExtra: { textShadow: '0 0 10px currentColor' },
    heroBg: 'linear-gradient(135deg, rgba(255,45,149,0.15), rgba(0,255,255,0.1))',
    heroPadding: '36px 24px', heroTitleSize: '32px', heroTitleColor: '#ff2d95',
    heroTitleExtra: { textShadow: '0 0 20px rgba(255,45,149,0.5)', fontFamily: "'VT323', monospace" },
    heroTextColor: '#00ffff', heroBorder: 'none', heroExtra: {},
    sectionPadding: '24px', sectionTitleSize: '22px', sectionTitleColor: '#00ffff',
    sectionTitleExtra: { textShadow: '0 0 10px rgba(0,255,255,0.3)', fontFamily: "'VT323', monospace" },
    sectionExtra: {},
    cardBg: 'rgba(255,45,149,0.08)', cardBorder: '1px solid rgba(255,45,149,0.3)',
    cardRadius: '4px', cardPadding: '18px',
    cardExtra: { boxShadow: '0 0 15px rgba(255,45,149,0.1)' },
    cardTitleColor: '#ff2d95', cardTitleExtra: { fontFamily: "'VT323', monospace" },
    cardTextColor: 'rgba(255,255,255,0.6)',
    linkColor: '#00ffff', linkDecoration: 'none',
    linkExtra: { textShadow: '0 0 8px rgba(0,255,255,0.3)' },
    formBg: 'rgba(0,0,0,0.3)', formBorder: '1px solid rgba(0,255,255,0.2)',
    labelColor: '#00ffff',
    inputBg: 'rgba(0,0,0,0.5)', inputBorder: '1px solid rgba(255,45,149,0.3)',
    inputRadius: '2px', inputColor: '#ff2d95', inputPadding: '10px 14px', inputExtra: {},
    btnBg: 'linear-gradient(135deg, #ff2d95, #ff6b2b)', btnColor: '#fff', btnRadius: '2px',
    btnPadding: '10px 24px',
    btnExtra: { textShadow: '0 0 10px rgba(255,255,255,0.3)', fontFamily: "'VT323', monospace", fontSize: '16px' },
    footerBg: 'rgba(0,0,0,0.5)', footerColor: 'rgba(255,45,149,0.5)',
    footerExtra: { borderTop: '1px solid rgba(255,45,149,0.3)' },
  }),
}

function applyFeatures(config, features) {
  for (const feature of features) {
    switch (feature) {
      case 'rounded':
        config.cardRadius = '20px'; config.btnRadius = '24px'; config.inputRadius = '12px'; break
      case 'sharp':
        config.cardRadius = '0'; config.btnRadius = '0'; config.inputRadius = '0'; break
      case 'gradient':
        if (!config.navBg?.includes?.('gradient')) {
          config.heroBg = `linear-gradient(135deg, ${config.heroBg || '#333'}, ${adjustColor(config.heroBg?.replace?.(/[^#0-9a-f]/gi, '') || '#555555', 40)})`
        }
        break
      case 'shadow':
        config.cardExtra = { ...(config.cardExtra || {}), boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }
        config.btnExtra = { ...(config.btnExtra || {}), boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }
        break
      case 'glass':
        config.cardBg = 'rgba(255,255,255,0.08)'
        config.cardExtra = { ...(config.cardExtra || {}), backdropFilter: 'blur(20px)', boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }
        config.cardBorder = '1px solid rgba(255,255,255,0.15)'
        config.navExtra = { ...(config.navExtra || {}), backdropFilter: 'blur(20px)' }
        break
      case 'serif':
        config.fontFamily = "'Playfair Display', 'Georgia', serif"; break
      case 'sansserif':
        config.fontFamily = "'Inter', sans-serif"; break
      case 'monospace':
        config.fontFamily = "'Courier Prime', 'Courier New', monospace"; break
      case 'large':
        config.heroTitleSize = '36px'; config.sectionTitleSize = '24px'; config.navFontSize = '16px'; break
      case 'spacious':
        config.heroPadding = '56px 36px'; config.sectionPadding = '32px'; config.cardPadding = '28px'; break
      case 'compact':
        config.heroPadding = '20px 16px'; config.sectionPadding = '16px'; config.cardPadding = '14px'; break
    }
  }
  return config
}

function generateInsight(mood, colors, features) {
  const parts = []
  const moodDescriptions = {
    professional: 'a polished corporate aesthetic with structured layouts and business-appropriate typography',
    playful: 'an energetic, vibrant design with dynamic color combinations and rounded elements',
    elegant: 'a sophisticated, premium look with refined typography and subtle decorative accents',
    dark: 'a sleek dark interface with high-contrast text and reduced eye strain',
    warm: 'a welcoming, earthy palette with organic textures and comfortable reading experience',
    modern: 'a modern, balanced design transformation with clean visual hierarchy',
    futuristic: 'a high-tech digital interface with glowing accents and sci-fi inspired elements',
    clean: 'a pristine, content-focused layout with maximum whitespace and minimal distractions',
    bold: 'a high-impact design with strong visual hierarchy, oversized typography, and dramatic contrasts',
    retro: 'a nostalgic 80s-inspired aesthetic with neon glows, CRT effects, and monospaced fonts',
  }
  parts.push(`Applied ${moodDescriptions[mood.primary] || 'a tailored style transformation'}`)

  if (colors.primary) {
    parts.push(`using ${colors.names[0]} as the primary accent color${colors.secondary ? ` with ${colors.names[1]} complements` : ''}`)
  }

  if (features.list.length > 0) {
    const featureDescs = {
      rounded: 'rounded corners', sharp: 'sharp edges', gradient: 'gradient backgrounds',
      shadow: 'elevated shadows', glass: 'glassmorphism effects', serif: 'serif typography',
      sansserif: 'sans-serif typography', monospace: 'monospace typography',
      large: 'increased font sizes', spacious: 'generous spacing', compact: 'compact layout',
    }
    const descs = features.list.map(f => featureDescs[f]).filter(Boolean)
    if (descs.length) parts.push(`featuring ${descs.join(', ')}`)
  }

  return parts.join(' ') + '. The AI engine intelligently adapted all color relationships, typography scales, and spacing to maintain visual harmony across the entire page.'
}

export function parseCustomInstructions(text, siteId) {
  const lower = text.toLowerCase()
  const colors = detectColors(lower)
  const mood = detectMood(lower)
  const features = detectFeatures(lower)
  const keywords = [...mood.names, ...colors.names, ...features.names]

  const accent = colors.primary || '#ff6b2b'
  const moodGenerator = MOOD_BASES[mood.primary] || MOOD_BASES.modern
  let config = moodGenerator(accent)
  config = applyFeatures(config, features.list)

  const insight = generateInsight(mood, colors, features)
  return { config, insight, keywords: keywords.length ? keywords : ['custom', 'transformation'] }
}
