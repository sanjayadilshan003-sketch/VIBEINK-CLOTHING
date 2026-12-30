import { useState } from 'react'
import { BRAND, PRODUCTS, lkr, waLink } from './data'
import { Grid, Photo, Instagram, primary, ghost, h2, wrap } from './components'
import heroImg from './assets/1B8CB9F7-F8B3-4888-B970-8089EE9787FD.png'

export function Home() {
  return <>
    <section className="relative isolate overflow-hidden grid w-full gap-8 px-5 py-10 lg:grid-cols-12 lg:items-end lg:px-16">
      <video src="/920629826_1798447857931899.mp4" autoPlay muted loop playsInline className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
      <div className="lg:col-span-7">
        <h1 className="font-display uppercase leading-[.92]">
          <span className="block text-[27vw] lg:text-[13rem]">Vibe</span>
          <span className="outline-type block text-[27vw] lg:text-[13rem]">Ink</span>
        </h1>
        <p className="mt-6 max-w-md text-2xl font-extrabold">WEAR YOUR VIBE. OWN YOUR STYLE.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="#/shop" className={primary}>Shop the collection</a><a href="#/about" className={ghost}>Our story</a></div>
      </div>
      
    </section>
    <div className="overflow-hidden bg-lime py-3 text-black" aria-hidden="true">
      <div className="marquee flex w-max font-display text-2xl uppercase">{[0, 1].map(i => <span key={i} className="whitespace-pre">{'Wear your vibe. Own your style.     '.repeat(4)}</span>)}</div>
    </div>
    <section className={wrap}>
      <div className="mb-10 flex items-end justify-between gap-4"><h2 className={h2}>The line-up</h2><a href="#/shop" className="font-semibold underline hover:text-lime">View all</a></div>
      <Grid items={PRODUCTS.slice(0, 4)} />
    </section>
    <section className="mx-auto max-w-7xl px-5 pb-16">
  <div className="rounded-3xl bg-black px-6 py-12 text-center text-white">
    <p className="text-xs uppercase tracking-[0.3em] text-white/60">Customized Tees</p>
    <h2 className="mt-3 text-3xl font-bold uppercase">Customize Your Own Design</h2>
    <p className="mx-auto mt-4 max-w-xl text-white/70">Get your own design printed on a T-shirt. Send us your design, choose your color and size, and we will print it for you.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
      <span className="rounded-full border border-white/30 px-4 py-2">1. Send your design</span>
      <span className="rounded-full border border-white/30 px-4 py-2">2. Choose Color + Size </span>
      <span className="rounded-full border border-white/30 px-4 py-2">3. We print it for you </span>
    </div>
    <a href={waLink('Hi VIBEINK, I want a customized T-shirt')} target="_blank" className="mt-8 inline-block rounded-full bg-white px-8 py-3 font-semibold text-black">Send Your Design on WhatsApp</a>
  </div>
</section>
    <section className={wrap}>
  <h2 className={h2}>Shop With Confidence</h2>
  <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {[
      ['Islandwide Delivery', 'LKR 500 delivery fee. Delivered to your doorstep within 3 working days.'],
      ['Bank Transfer', 'Pay securely via bank transfer to confirm your order.'],
      ['Order on WhatsApp', 'Send us a message to place your order easily.'],
      ['Premium 220 GSM Cotton', 'Thick, high-quality cotton fabric with long-lasting prints.']
    ].map(([t, d]) => (
      <div key={t} className="border border-white/20 p-6">
        <h3 className="font-display text-2xl uppercase">{t}</h3>
        <p className="mt-3 text-white/70">{d}</p>
      </div>
    ))}
  </div>
</section>
  </>
}

export function Shop() {
  const [cat, setCat] = useState('All')
  const [size, setSize] = useState('')
  const [sort, setSort] = useState('featured')
  const items = PRODUCTS.filter(p => (cat === 'All' || p.category === cat) && (!size || p.sizes.includes(size)))
  if (sort !== 'featured') items.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  const select = 'border border-white/30 bg-black px-3 py-2'
  return (
    <section className={wrap}>
      <h1 className={h2}>Shop</h1>
      <div className="my-8 flex flex-wrap gap-2">
        {['All', ...new Set(PRODUCTS.map(p => p.category))].map(c =>
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`cursor-pointer border px-4 py-2 transition-colors ${cat === c ? 'border-lime bg-lime text-black' : 'border-white/30 hover:border-lime'}`}>{c}</button>)}
        <select aria-label="Filter by size" value={size} onChange={e => setSize(e.target.value)} className={select}>
          <option value="">All sizes</option>{[...new Set(PRODUCTS.flatMap(p => p.sizes))].map(s => <option key={s}>{s}</option>)}
        </select>
        <select aria-label="Sort" value={sort} onChange={e => setSort(e.target.value)} className={select}>
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option>
        </select>
      </div>
      {items.length ? <Grid items={items} /> : <button className={ghost} onClick={() => { setCat('All'); setSize('') }}>No matches. Clear filters</button>}
    </section>
  )
}

export function Product({ id }) {
  const p = PRODUCTS.find(x => x.id === id)
  const [color, setColor] = useState(p?.colors[0].name)
  const [size, setSize] = useState(p?.sizes.length === 1 ? p.sizes[0] : '')
  const [qty, setQty] = useState(1)
  const [print, setPrint] = useState('A4')
  const [shot, setShot] = useState(0)
  if (!p) return <section className={wrap}><h1 className={h2}>Product not found</h1><a href="#/shop" className={`${primary} mt-8`}>Back to shop</a></section>
  const prints = { A4: p.price, A3: p.price +200, A2: p.price +400 }
const price = prints[print]
const message = `Hi VIBEINK! I'd like to order:\n${p.name}\nColour: ${color}\nSize: ${size}\nBack print: ${print}\nQty: ${qty}\nTotal: ${lkr(price * qty)} (excl. delivery)\n${window.location.href}`
  const chip = on => `min-w-12 cursor-pointer border px-4 py-3 ${on ? 'border-lime text-lime' : 'border-white/30 hover:border-white'}`
  return (
    <section className={`${wrap} grid gap-10 md:grid-cols-2`}>
      <div>
        <Photo src={p.images[shot]} label={p.name} className="aspect-[4/5]" />
        {p.images.length > 1 && <div className="mt-2 flex gap-2">{p.images.map((s, i) => <button key={s} onClick={() => setShot(i)} className="w-20"><Photo src={s} label={`View ${i + 1}`} className="aspect-square" /></button>)}</div>}
      </div>
      <div className="self-start md:sticky md:top-24">
        
        <h1 className="mt-4 font-display text-5xl uppercase md:text-6xl">{p.name}</h1>
        <p className="mt-3 text-2xl text-lime">{lkr(price)}</p>
        <p className="mt-8 mb-3">Colour</p>
        <div className="flex flex-wrap gap-2">{p.colors.map(c => <button key={c.name} aria-pressed={color === c.name} onClick={() => setColor(c.name)} className={chip(color === c.name)}><span className="mr-2 inline-block h-3 w-3 rounded-full border border-white/40" style={{ background: c.hex }} />{c.name}</button>)}</div>
        <p className="mt-8 mb-3">Back Print Size</p>
<div className="flex flex-wrap gap-2">{Object.keys(prints).map(s => <button key={s} aria-pressed={print === s} onClick={() => setPrint(s)} className={chip(print === s)}>{s} - {lkr(prints[s])}</button>)}</div>
        <p className="mt-8 mb-3">Size</p>
        <div className="flex flex-wrap gap-2">{p.sizes.map(s => <button key={s} aria-pressed={size === s} onClick={() => setSize(s)} className={chip(size === s)}>{s}</button>)}</div>
        <details className="mt-6 border border-white/20">
  <summary className="cursor-pointer p-4 uppercase">Size Chart (Inches)</summary>
  <div className="space-y-6 p-4 pt-0">
    {[
      ['Regular Fit', [['S', 18, 25], ['M', 19, 26], ['L', 20, 27], ['XL', 21, 28]]],
      ['Oversized Fit', [['S', 22, 27], ['M', 23, 28], ['L', 24, 29], ['XL', 25, 30]]]
    ].map(([fit, rows]) => (
      <div key={fit}>
        <h3 className="mb-2 uppercase">{fit}</h3>
        <table className="w-full text-left text-sm">
          <thead><tr className="text-white/60"><th className="py-1">Size</th><th>Chest</th><th>Length</th></tr></thead>
          <tbody>{rows.map(([s, c, l]) => <tr key={s} className="border-t border-white/10"><td className="py-1">{s}</td><td>{c}"</td><td>{l}"</td></tr>)}</tbody>
        </table>
      </div>
    ))}
    <p className="text-sm text-white/60">Measurements may vary by 0.5 inch.</p>
  </div>
</details>
        <div className="mt-8 flex items-center gap-4">Quantity
          <button aria-label="Decrease quantity" className={chip()} onClick={() => setQty(Math.max(1, qty - 1))}>−</button><span>{qty}</span>
          <button aria-label="Increase quantity" className={chip()} onClick={() => setQty(qty + 1)}>+</button>
        </div>
        {size ? <a className={`${primary} mt-8 w-full text-center`} href={waLink(message)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          : <button disabled className="mt-8 w-full bg-neutral-800 px-7 py-4 text-neutral-400">Select a size to order</button>}
      </div>
    </section>
  )
}

export const About = () => <>
  <section className={wrap}>
    <h1 className={h2}>Your vibe,<br />in ink</h1>
    <div className="mt-10 grid gap-10 md:grid-cols-2">
      <p className="text-xl leading-relaxed text-neutral-300">VIBEINK CLOTHING is a streetwear brand from Sri Lanka, made for people who dress like themselves. Bold graphics, easy fits and pieces you can wear your own way. Wear your vibe. Own your style.</p>
      <Photo label="Brand story photo" className="aspect-[4/3]" />
    </div>
  </section>
  <section className={wrap}>
  <h2 className="text-3xl font-black uppercase tracking-tight">The Vibe Ink Way</h2>
  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {[
      ["Bold Graphic Tees", "Eye-catching designs with a strong look."],
      ["Printed in Sri Lanka", "Every tee is printed locally with care."],
      ["Premium 220 GSM Cotton", "Thick, comfortable fabric made to last."],
      ["Since 2026", "A new Sri Lankan streetwear label, just getting started."],
    ].map(([title, text]) => (
      <div key={title} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
        <h3 className="font-black uppercase">{title}</h3>
        <p className="mt-2 text-neutral-400">{text}</p>
      </div>
    ))}
  </div>
</section>
</>

export function Contact() {
  const rows = [
    ['WhatsApp', waLink('Hi VIBEINK! I have a question.'), BRAND.whatsapp && '+' + BRAND.whatsapp],
    ['Email', BRAND.email && `mailto:${BRAND.email}`, BRAND.email],
    ['Instagram', BRAND.instagram && `https://instagram.com/${BRAND.instagram}`, BRAND.instagram && '@' + BRAND.instagram],
    ['Facebook', BRAND.facebook, BRAND.facebook && 'Visit page'],
    ['TikTok', BRAND.tiktok, BRAND.tiktok && 'Visit profile'],
  ]
  return (
    <section className={wrap}>
      <h1 className={`${h2} mb-10`}>Talk to us</h1>
      {rows.map(([name, href, text]) => <div key={name} className="flex justify-between gap-4 border-t border-white/20 py-6 text-xl">
        <span className="font-extrabold">{name}</span>
        {text ? <a href={href} target="_blank" rel="noreferrer" className="break-all hover:text-lime">{text}</a> : <span className="text-neutral-500">Coming soon</span>}
      </div>)}
    </section>
  )
}
