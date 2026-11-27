import { Drama, Dumbbell, Smile, Laugh, Music, MessagesSquare, HeartPulse, Users, Bike, Camera, Clapperboard, Play } from 'lucide-react'
import { skills } from '../data.js'

const icons = [Drama, Dumbbell, Smile, Laugh, Music, MessagesSquare, HeartPulse, Users, Bike, Camera]

export function Skills() {
  return (
    <section id="skills" className="col">
      <h2 className="h big">Skills &amp; Interests</h2>
      <ul className="skills">
        {skills.map((s, i) => { const I = icons[i]; return (<li key={s}><I size={30} strokeWidth={1.5} /><span>{s}</span></li>) })}
      </ul>
    </section>
  )
}

export function Experience() {
  return (
    <section id="experience" className="col">
      <h2 className="h big">Experience</h2>
      <div className="glass exp">
        <Clapperboard size={64} strokeWidth={1.3} />
        <div>
          <h3>Newcomer</h3>
          <p>I am a newcomer with no professional acting experience yet. I have participated in stage performances and college cultural activities, which have strengthened my interest and confidence in acting. I am eager to learn, take on challenging roles, and grow as a performer.</p>
        </div>
      </div>
    </section>
  )
}

export function Showreel() {
  return (
    <section id="showreel" className="col">
      <h2 className="h big">Showreel</h2>
      <div className="glass neon reel">
        <div className="reel-ico"><Clapperboard size={56} strokeWidth={1.3} /><Play size={34} /></div>
        <div>
          <h3>Showreel (Coming Soon)</h3>
          <p>A short acting showcase highlighting my performance, expressions, and versatility will be added here soon.</p>
        </div>
      </div>
    </section>
  )
}
