import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Gallery from './components/Gallery.jsx'
import { Skills, Experience, Showreel } from './components/Sections.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <div className="trio">
          <Skills /><Experience /><Showreel />
        </div>
      </main>
      <Footer />
    </>
  )
}
