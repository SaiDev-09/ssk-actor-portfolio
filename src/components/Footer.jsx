import { Mail, Phone, MapPin, ArrowRight, Instagram, Youtube, MessageCircle, ArrowUp } from 'lucide-react'
import { contact } from '../data.js'

export default function Footer() {
  const whatsappNumber = contact.phoneHref.replace(/\D/g, '')

  return (
    <footer id="contact" className="footer">
      <div className="mountains" aria-hidden="true" />
      <div className="f-in">
        <h2 className="connect">Let’s Connect</h2>
        <p className="f-note">I’m open to film auditions, short films, advertisements and other acting opportunities.</p>

        <a className="f-item" href={`mailto:${contact.email}`}><Mail size={20} />{contact.email}</a>
        <a className="f-item" href={`tel:${contact.phoneHref}`}><Phone size={20} />{contact.phone}</a>
        <a className="f-item" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer"><MessageCircle size={20} />WhatsApp</a>
        <span className="f-item"><MapPin size={20} />{contact.place}</span>

        <div className="f-socials">
          <a href="https://www.instagram.com/sai._singireddy/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={20} /></a>
          {/* <a href="https://www.youtube.com/@YOUR_USERNAME" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={20} /></a> */}
          <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a>
        </div>

        <a className="btn btn-blue" href={`mailto:${contact.email}`}>Contact Me <ArrowRight size={16} /></a>
      </div>

      <div className="f-bottom">
        <span>© {new Date().getFullYear()} SSK. All Rights Reserved.</span>
        <a href="#home">Back to Top <ArrowUp size={15} /></a>
      </div>
    </footer>
  )
}