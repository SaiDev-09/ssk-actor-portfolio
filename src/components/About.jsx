import { User, CalendarDays, Ruler, MapPin, Globe, GraduationCap, Clock } from 'lucide-react'
import { images, profile } from '../data.js'

const icons = [User, CalendarDays, Ruler, MapPin, Globe, GraduationCap, Clock]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-left">
        <div>
          <h2 className="h">About Me</h2>
          <p>I am a 21-year-old B.Tech Computer Science student and an aspiring actor. Cinema has always fascinated me, and I am deeply interested in performing, expressing emotions, and taking on diverse roles. I am a quick learner, disciplined, and always eager to improve my craft.</p>
        </div>
        <img className="portrait" src={images.about} alt="Portrait of Singireddy Sai Kumar" loading="lazy" />
      </div>
      <div className="about-right">
        <h2 className="h">Personal Profile</h2>
        <dl>
          {profile.map(([k, v], i) => {
            const I = icons[i]
            return (<div className="pr" key={k}><I size={16} /><dt>{k}</dt><span>:</span><dd>{v}</dd></div>)
          })}
        </dl>
      </div>
    </section>
  )
}
