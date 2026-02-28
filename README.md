# VisioAI

A Prototype for a potential project that reimagines how websites can be transformed on the fly using AI-powered design styling to improve and customize the UI and the UX of the site.

## What is VisioAI?

VisioAI is a prototype that simulates a Chrome extension that lets you apply AI-generated design transformations to any website in real-time. Click a style preset (Glassmorphism, Retro 80s, Minimalist, Cyberpunk, etc.) and watch the entire site redesign itself in seconds. Or use natural language instructions like "Make it dark and professional with blue accents" and the AI generates the styling for you.

For a better understanding of how we potentially plan to implement project, The **X-Ray mode** shows you exactly what's happening behind the scenes — the processing pipeline, the DOM nodes being scanned, the style rules being generated, and a live activity log of every transformation step.

## Features

### 🎨 Style Presets
Six pre-built design systems you can apply instantly:
- **Glassmorphism** — Frosted glass aesthetics with blur and transparency
- **Retro 80s** — Neon colors, scanlines, and monospaced fonts
- **Minimalist** — Maximum whitespace, clean typography
- **Cyberpunk** — Angular shapes, glitch effects, neon accents
- **Neumorphism** — Soft shadows and tactile surfaces
- **Nature & Organic** — Warm tones, botanical patterns, serifs

Each transformation is supposed to take shortest amount of time possible and goes through four phases: scanning, analyzing, applying, and completion. You'll see real-time visual feedback at every step.

### 🤖 Custom Instructions
Type natural language instructions and the AI parser extracts:
- **Colors** — "blue", "gold", "coral", or hex codes like "#ff6b2b"
- **Moods** — "professional", "playful", "elegant", "dark", "warm", "modern", "futuristic", "clean", "bold", "retro"
- **Features** — "rounded corners", "gradient", "shadows", "glassmorphism", "serif fonts", "spacious", "compact"

The parser builds a complete style config on the fly, detecting keywords and combining them into a cohesive design system.

### 🔬 X-Ray Mode
The secret sauce. See the entire transformation pipeline live:
- **Processing Pipeline** — 6 nodes (Input → DOM Parser → Analyzer → AMD AI → CSS Gen → Renderer) that glow as they execute
- **Activity Log** — Terminal-style feed with timestamped entries for every action
- **System Components** — Tech stack badges (AMD AI Engine, React 19, CSS Houdini, etc.)
- **Performance Metrics** — Live stats on DOM nodes scanned, style rules generated, transform time

### ⚡ UX Enhancements
10 toggleable improvements for any site:
- Floating Action Button
- Keyboard Shortcuts Help
- Back to Top Button
- Sticky Smart Navbar
- Breadcrumb Navigation
- Accessibility Boost

Plus 4 new smart enhancements:
- **Dark Mode Toggle** — One-click inverted colors (with image correction)
- **Reading Progress Bar** — Visual scroll indicator at the top
- **Smart Tooltips** — Highlights interactive elements with hover labels
- **Estimated Read Time** — Word count → reading time badge

## Tech Stack

**Minimal and intentional.** No UI libraries, no component frameworks beyond React:
- **React 19** — State management and component structure
- **Vite 7.3** — Lightning-fast dev server and builds
- **Plain CSS** — Hand-written styles (no Tailwind, no CSS-in-JS)
- **Google Fonts** — Inter, VT323, Courier Prime, Playfair Display


## Getting Started

```bash
cd visioai
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Project Structure

```
src/
├── App.jsx                         # Root component + state management
├── components/
│   ├── ExtensionPanel.jsx         # Left sidebar UI
│   ├── ExtensionPanel.css
│   ├── BrowserPanel.jsx           # Right simulated browser
│   ├── BrowserPanel.css
│   ├── DemoSite.jsx               # Site router
│   ├── UxOverlays.jsx             # All 10 UX enhancement components
│   ├── UxOverlays.css
│   ├── TransformOverlay.jsx       # Multi-phase animation overlay
│   ├── TransformOverlay.css
│   ├── XRayPanel.jsx              # X-Ray mode content
│   └── XRayPanel.css
├── sites/
│   ├── GovPortal.jsx              # Demo site 1
│   ├── QuickFix.jsx               # Demo site 2
│   ├── ShopBasic.jsx              # Demo site 3
│   └── Blog.jsx                   # Demo site 4
├── styles/
│   └── styleConfigs.js            # 24 style variants (4 sites × 6 styles)
├── utils/
│   └── smartParser.js             # Natural language → style config
├── App.css
├── index.css
└── main.jsx
```

## How the Magic Happens

1. **Pick a preset** → Transform phase starts (scanning → analyzing → applying → complete)
2. **DOM scan** → DemoSite renders with current style config applied
3. **Style application** → All inline styles transition 
4. **Log entry** → Activity log captures the action for a better understanding of th project in X-Ray mode

For custom instructions:
1. Type something like "Dark and minimalist with gold accents"
2. `smartParser.js` extracts colors, moods, and features
3. Generates a matched mood profile (gets 100+ CSS properties pre-built)
4. Applies feature modifiers (rounded corners, shadows, etc.)
5. Outputs full style config + descriptive insight text

All transformations go through the same 4-phase sequence, so the UI stays consistent and the user always knows what's happening.

## The Four Demo Sites

Each "website" is a fully-rendered React component with realistic content:

- **GovPortal** — Municipal government site with notices, links, and a contact form
- **QuickFix** — Plumbing business with services and booking
- **ShopBasic** — E-commerce storefront with products and cart
- **Blog** — Personal portfolio site with articles

All sites accept a `styleConfig` object and apply transformations via inline React styles. The `t(key, fallback)` helper pattern makes it easy to reference style values.

## Why This Approach?

**Speed.** No build-time CSS processing, no theme switching lag. Pure React state → styles applied instantly.

**Clarity.** Every style is explicit. No magic, no abstractions. If you want to know why something looks a certain way, read `styleConfigs.js` or hover over the element.

**Hackathon-friendly.** Built in 3 hours with zero external dependencies beyond React/Vite. Easy to explain, easy to modify, easy to extend.

## What We're Proud Of

- The **multi-phase animation** makes slow operations feel intentional, not buggy
- The **X-Ray mode** actually shows real technical depth (not just pretty visuals)
- The **custom parser** handles natural language surprisingly well for 200 lines of code
- The **activity log** proves the tool does real work behind the scenes
- All **10 UX enhancements** actually work and integrate seamlessly

## Future Improvements

If this were production:
- Real backend AI for style generation (Claude API, etc.)
- Browser extension packaging for actual Chrome/Firefox
- Database to save user-created styles
- Team collaboration on style templates
- Export CSS/Figma designs from the transformations
- Color harmony validation (WCAG contrast ratios)

## Notes

The dev server runs on port 3000. All transformations are client-side only. The "AMD AI Engine" in X-Ray mode is a fun nod to the hackathon organizing body— the real magic is the `smartParser.js` keyword extraction and the `styleConfigs.js` mood templates.

Built for the AMD Hackathon, February 2026.

---

**Questions?** Check the browser console for debug logs. Everything is logged to help you understand what's happening under the hood.
