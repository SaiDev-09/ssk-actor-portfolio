import { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { nav } from '../data.js'
import { downloadPortfolio } from '../pdf.js'

export function DownloadButton({ className = '' }) {
  const [busy, setBusy] = useState(false)
  const run = async () => { setBusy(true); try { await downloadPortfolio() } finally { setBusy(false) } }
  return (
    <button className={`btn btn-blue ${className}`} onClick={run} disabled={busy}>
      <Download size={16} /> {busy ? 'Preparing…' : 'Download Portfolio'}
    </button>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#home" className="logo"><span>SSK</span><small>Actor Portfolio</small></a>
      <nav className={open ? 'links open' : 'links'}>
        {nav.map((n) => (
          <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>
        ))}
        <DownloadButton className="only-mobile" />
      </nav>
      <DownloadButton className="only-desktop" />
      <button className="burger" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}
