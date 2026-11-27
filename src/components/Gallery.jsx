import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery, filters } from '../data.js'

export default function Gallery() {
  const [f, setF] = useState('All')
  const [lb, setLb] = useState(null)
  const items = gallery.filter((g) => f === 'All' || g.cats.includes(f))
  const step = (d) => setLb((i) => (i + d + items.length) % items.length)

  useEffect(() => {
    if (lb === null) return
    const k = (e) => { if (e.key === 'Escape') setLb(null); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  })

  return (
    <section id="gallery" className="gallery">
      <div className="g-head">
        <h2 className="h big">Gallery</h2>
        <div className="chips">
          {filters.map((x) => (
            <button key={x} className={x === f ? 'chip on' : 'chip'} onClick={() => setF(x)}>{x}</button>
          ))}
        </div>
      </div>
      <motion.div layout className="g-grid">
        <AnimatePresence mode="popLayout">
          {items.map((g, i) => (
            <motion.button layout key={g.src} className="g-card" onClick={() => setLb(i)}
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
              <img src={g.src} alt={g.alt} loading="lazy" style={{ objectPosition: g.pos }} />
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {lb !== null && items[lb] && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(null)}>
            <button className="lb-x" aria-label="Close" onClick={() => setLb(null)}><X /></button>
            <button className="lb-n l" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1) }}><ChevronLeft /></button>
            <img src={items[lb].src} alt={items[lb].alt} onClick={(e) => e.stopPropagation()} />
            <button className="lb-n r" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1) }}><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
