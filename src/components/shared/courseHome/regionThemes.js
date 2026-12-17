// 統一產區視覺主題 — Phase 1 共用元件用
// 每個產區只需定義 3 個 token：primary / accent / icon
// 元件透過 CSS 變數 (var(--region-primary)) 套用

export const REGION_THEMES = {
  bordeaux:   { primary: '#8B0000', accent: '#D4AF37', icon: '🇫🇷', surface: '#fdf6f7' },
  bourgogne:  { primary: '#722F37', accent: '#C9B037', icon: '🍇', surface: '#faf5ff' },
  italy:      { primary: '#008C45', accent: '#CD212A', icon: '🇮🇹', surface: '#f4faf6' },
  germany:    { primary: '#000000', accent: '#FFCE00', icon: '🇩🇪', surface: '#fafafa' },
  spain:      { primary: '#AA151B', accent: '#F1BF00', icon: '🇪🇸', surface: '#fff8ec' },
  portugal:   { primary: '#046A38', accent: '#DA291C', icon: '🇵🇹', surface: '#f3faf5' },
  loire:      { primary: '#1f6feb', accent: '#7ec8e3', icon: '🌊', surface: '#f3f8fd' },
  hungary:    { primary: '#C8102E', accent: '#477050', icon: '🇭🇺', surface: '#fdf5f6' },
  greece:     { primary: '#0D5EAF', accent: '#B8902A', icon: '🇬🇷', surface: '#f2f7fc' },
  rhone:      { primary: '#7A2E5C', accent: '#D08C2F', icon: '🇫🇷', surface: '#fbf5f8' },
  champagne:  { primary: '#A8801C', accent: '#E8D48B', icon: '🥂', surface: '#fdf9ee' },
  brandy:     { primary: '#8A4B14', accent: '#F0DABE', icon: '🥃', surface: '#fbf4ea' },
  diploma:    { primary: '#2F4858', accent: '#D6E2EA', icon: '🎓', surface: '#f3f6f8' },
  cocktails:  { primary: '#6B2D3C', accent: '#EBD3D8', icon: '🍸', surface: '#faf3f4' },
  sommelier:  { primary: '#6B2D3C', accent: '#EBD3D8', icon: '🍷', surface: '#faf3f4' },
  morocco:    { primary: '#C1272D', accent: '#F4D6D0', icon: '🏜️', surface: '#fbf5f2' },
  tunisia:    { primary: '#B5121B', accent: '#F3D5D2', icon: '🏛️', surface: '#fbf5f3' },
  uruguay:    { primary: '#1F5FA8', accent: '#D6E4F5', icon: '☀️', surface: '#f3f7fc' },
    provence:   { primary: '#6F5AA8', accent: '#E4DDF3', icon: '🌿', surface: '#f6f3fb' },
  canada:     { primary: '#C8102E', accent: '#F6D3D7', icon: '🍁', surface: '#fdf3f4' },
  southwest:  { primary: '#4B2E55', accent: '#E6D8EA', icon: '🍇', surface: '#f8f3f9' },
  languedoc:  { primary: '#9C4A1A', accent: '#F2DCC8', icon: '🌞', surface: '#fbf5ef' },
  chile:  { primary: '#A4343A', accent: '#F0CFCF', icon: '🇨🇱', surface: '#fbf3f3' },
  usother:  { primary: '#1F4E79', accent: '#C9DDF0', icon: '🇺🇸', surface: '#f1f6fb' },
  argentina:  { primary: '#6A2C5E', accent: '#E6CDE2', icon: '🇦🇷', surface: '#f8f2f7' },
  southafrica:  { primary: '#C2571A', accent: '#F2C7A3', icon: '🌅', surface: '#fdf5ee' },
  austria:  { primary: '#B3202E', accent: '#F0B8BE', icon: '🏔️', surface: '#fdf3f4' },
  newzealand: { primary: '#0a3d2e', accent: '#5cb85c', icon: '🥝', surface: '#f4f9f5' },
  australia:  { primary: '#012169', accent: '#E4002B', icon: '🦘', surface: '#f4f6fb' },
  california: { primary: '#b45309', accent: '#fbbf24', icon: '🌟', surface: '#fef9f0' },
  alsace:     { primary: '#2d6a4f', accent: '#c9a227', icon: '🍇', surface: '#f3f9f4' },
  sparkling:  { primary: '#B8860B', accent: '#F3E3A5', icon: '🥂', surface: '#fdf9ee' },
  fortified:  { primary: '#8B4513', accent: '#EBD3B5', icon: '🥃', surface: '#fbf5ee' },
  d1:         { primary: '#4F6F1F', accent: '#DCE8C4', icon: '🍇', surface: '#f6f9ee' },
  d2:         { primary: '#2F5D8A', accent: '#C9DCEE', icon: '💼', surface: '#f4f8fc' },
  switzerland: { primary: '#B3202E', accent: '#F2C4C9', icon: '🏔️', surface: '#fdf5f5' },
  georgia:     { primary: '#A64B2A', accent: '#F1D2C2', icon: '🏺', surface: '#fbf4f0' },
  easterneurope: { primary: '#5F6B4A', accent: '#D9DEC9', icon: '🏔️', surface: '#f6f7f1' },
  turkey: { primary: '#B03A2E', accent: '#F2D3CF', icon: '🇹🇷', surface: '#fbf3f2' }
}

export function getTheme(key) {
  return REGION_THEMES[key] || REGION_THEMES.bordeaux
}

// 將 theme 物件轉為 CSS 變數字串（給 :style 用）
export function themeToCssVars(theme) {
  return {
    '--region-primary': theme.primary,
    '--region-accent':  theme.accent,
    '--region-surface': theme.surface
  }
}
