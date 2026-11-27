import { motion } from 'framer-motion'
import { Play, Mail } from 'lucide-react'
import { images, bio } from '../data.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero-bg" src={images.hero} alt="" aria-hidden="true" />
      <div className="hero-photo">
        <img src={images.hero} alt="Sai Kumar watching the sunset by the sea" />
      </div>
      <div className="hero-shade" />
      <motion.div className="hero-text" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="eyebrow">ASPIRING ACTOR</p>
        <h1><span>SINGIREDDY</span><em>SAI KUMAR</em></h1>
        <p className="lead">{bio}</p>
        <div className="row">
          <a href="#gallery" className="btn btn-blue"><Play size={16} fill="currentColor" /> Explore Portfolio</a>
          <a href="#contact" className="btn btn-ghost"><Mail size={16} /> Contact Me</a>
        </div>
      </motion.div>
      <div className="signature" aria-hidden="true">SSK</div>
      <motion.div className="film" initial={{ opacity: 0, x: 40, rotate: 14 }} animate={{ opacity: 1, x: 0, rotate: 9 }} transition={{ duration: 1, delay: 0.2 }}>
        {images.film.map((s, i) => (
          <div className="frame" key={i}><img src={s} alt={`Black and white portrait ${i + 1}`} loading="lazy" /></div>
        ))}
      </motion.div>
    </section>
  )
}
