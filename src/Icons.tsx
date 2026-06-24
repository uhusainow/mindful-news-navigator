// Inline SVG icons — lightweight, no icon dependency.
import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }
const base = (size = 22): SVGProps<SVGSVGElement> => ({
  width: size, height: size, viewBox: '0 0 24 24',
  fill: 'none', stroke: 'currentColor', strokeWidth: 1.8,
  strokeLinecap: 'round', strokeLinejoin: 'round',
})

export const Leaf = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6" /></svg>
)
export const Shield = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
)
export const Sliders = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></svg>
)
export const Headphones = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 14v-2a9 9 0 0 1 18 0v2" /><path d="M21 16a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2z" /><path d="M3 16a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z" /></svg>
)
export const Menu = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" /></svg>
)
export const Home = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></svg>
)
export const Heart = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1L12 21l8.8-8.3a5 5 0 0 0 0-7.1z" /></svg>
)
export const Search = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.7" y2="16.7" /></svg>
)
export const Chat = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M21 11.5a8 8 0 0 1-11.3 7.3L3 21l2.2-6.7A8 8 0 1 1 21 11.5z" /></svg>
)
export const User = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></svg>
)
export const Bookmark = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" /></svg>
)
export const Filter = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 5h18l-7 8v6l-4-2v-4z" /></svg>
)
export const Play = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p} fill="currentColor" stroke="none"><path d="M7 5v14l12-7z" /></svg>
)
export const Pause = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p} fill="currentColor" stroke="none"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
)
export const Send = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p} fill="currentColor" stroke="none"><path d="M3 11 21 3l-8 18-2.5-7.5z" /></svg>
)
export const Back = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><polyline points="15 18 9 12 15 6" /></svg>
)
export const Close = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><line x1="6" y1="6" x2="18" y2="18" /><line x1="18" y1="6" x2="6" y2="18" /></svg>
)
export const Info = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="12" cy="12" r="9" /><line x1="12" y1="11" x2="12" y2="16" /><circle cx="12" cy="8" r="0.6" fill="currentColor" /></svg>
)
export const Bot = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><rect x="4" y="8" width="16" height="11" rx="3" /><line x1="12" y1="8" x2="12" y2="5" /><circle cx="12" cy="4" r="1" /><circle cx="9" cy="13" r="1" fill="currentColor" /><circle cx="15" cy="13" r="1" fill="currentColor" /></svg>
)
export const SkipBack = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><polygon points="11 19 2 12 11 5 11 19" fill="currentColor" stroke="none" /><line x1="20" y1="5" x2="20" y2="19" /></svg>
)
export const SkipFwd = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><polygon points="13 5 22 12 13 19 13 5" fill="currentColor" stroke="none" /><line x1="4" y1="5" x2="4" y2="19" /></svg>
)
export const Sparkle = ({ size, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></svg>
)
