import { useState } from 'react'
import { BRAND, lkr } from './data'

export const btn = 'inline-block px-7 py-4 font-extrabold text-sm transition-colors cursor-pointer'
export const primary = `${btn} bg-lime text-black hover:bg-white`
export const ghost = `${btn} border border-white/40 hover:border-lime hover:text-lime`
export const h2 = 'font-display uppercase text-5xl md:text-7xl leading-none'
export const wrap = 'mx-auto max-w-7xl px-5 py-16 md:py-24'
const LINKS = [['Shop', '#/shop'], ['About', '#/about'], ['Contact', '#/contact']]

export function Header({ path }) {
  const [open, setOpen] = useState(false)
  const links = LINKS.map(([t, h]) => (
    <a key={h} href={h} onClick={() => setOpen(false)} className={`font-semibold hover:text-lime ${path === h.slice(1) ? 'text-lime' : ''}`}>{t}</a>
  ))
  return (
    <header className="sticky top-0 z-20 border-b border-white/15 bg-black/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5">
        <a href="#/" onClick={() => setOpen(false)} className="font-display text-3xl tracking-wide">VIBEINK</a>
        <nav className="hidden gap-10 md:flex">{links}</nav>
        <button className="p-2 font-extrabold md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && <nav className="page flex h-[calc(100dvh-4rem)] flex-col gap-6 bg-black px-5 py-10 font-display text-5xl uppercase md:hidden">{links}</nav>}
    </header>
  )
}

export function Photo({ src, label, className = '' }) {
  if (src) return <img src={src} alt={label} loading="lazy" className={`w-full object-cover ${className}`} />
  return (
    <div role="img" aria-label={`${label} image placeholder`} className={`flex w-full flex-col items-center justify-center bg-neutral-900 text-center ${className}`}>
      <span className="outline-type font-display text-6xl opacity-40">VI</span>
      <span className="mt-3 px-3 text-xs text-neutral-400">{label}<br />Add your photo</span>
    </div>
  )
}

export const ProductCard = ({ p }) => (
  <a href={`#/product/${p.id}`} className="group block">
    <div className="overflow-hidden"><Photo src={p.images[0]} label={p.name} className="aspect-[4/5] transition-transform duration-500 group-hover:scale-105" /></div>
    <h3 className="mt-3 font-semibold group-hover:text-lime">{p.name}</h3>
    <p className="text-neutral-400">{lkr(p.price)}</p>
  </a>
)
export const Grid = ({ items }) => <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-5">{items.map(p => <ProductCard key={p.id} p={p} />)}</div>

export function Instagram() {
  const url = BRAND.instagram ? `https://instagram.com/${BRAND.instagram}` : 'https://instagram.com'
  return (
    <section className={wrap}>
      <h2 className={h2}>On the feed</h2>
      <div className="my-8 grid grid-cols-2 gap-2 md:grid-cols-4">
        {BRAND.instagramPosts.length
          ? BRAND.instagramPosts.map(u => <iframe key={u} title="Instagram post" src={u.split('?')[0].replace(/\/?$/, '/') + 'embed'} className="h-[420px] w-full bg-white" loading="lazy" />)
          : [1, 2, 3, 4].map(n => <a key={n} href={url} target="_blank" rel="noreferrer" className="transition-opacity hover:opacity-70"><Photo label={`Instagram post ${n}`} className="aspect-square" /></a>)}
      </div>
      <a href={url} target="_blank" rel="noreferrer" className={ghost}>Follow on Instagram</a>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-white/15 pt-12">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-5">
        <p className="max-w-xs text-neutral-400">VIBEINK CLOTHING. Streetwear from Sri Lanka.</p>
        <nav className="flex gap-6">{LINKS.map(([t, h]) => <a key={h} href={h} className="hover:text-lime">{t}</a>)}</nav>
        <div className="flex gap-6 text-sm"><a href="https://www.facebook.com/share/1FTHT7SAX2/?mibextid=wwXIfr" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.tiktok.com/@vibeink_?_r=1&_t=ZS-9Cb4s0P14jM" target="_blank" rel="noreferrer">TikTok</a></div>
      </div>
      <p aria-hidden="true" className="mt-10 text-center font-display text-[25vw] leading-[.9] text-lime">VIBEINK</p>
    </footer>
  )
}
