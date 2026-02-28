import React from 'react'
import GovPortal from '../sites/GovPortal'
import QuickFix from '../sites/QuickFix'
import ShopBasic from '../sites/ShopBasic'
import Blog from '../sites/Blog'
import UxOverlays from './UxOverlays'
import { getStyleConfig } from '../styles/styleConfigs'

export default function DemoSite({ siteId, styleId, uxToggles, customCSS }) {
  const styleConfig = styleId ? getStyleConfig(siteId, styleId) : (customCSS || null)

  const siteComponents = {
    govportal: GovPortal,
    quickfix: QuickFix,
    shopbasic: ShopBasic,
    blog: Blog,
  }

  const SiteComponent = siteComponents[siteId]

  return (
    <div style={{ position: 'relative', minHeight: '100%' }}>
      <SiteComponent styleConfig={styleConfig} customCSS={customCSS} />
      <UxOverlays uxToggles={uxToggles} siteId={siteId} styleConfig={styleConfig} />
    </div>
  )
}
