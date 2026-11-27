import hero from './assets/hero.jpg'
import about from './assets/about.jpg'
import film1 from './assets/film1.jpg'
import film2 from './assets/film2.jpg'
import film3 from './assets/film3.jpg'
import g1 from './assets/g1.jpg'
import g2 from './assets/g2.jpg'
import g3 from './assets/g3.jpg'
import g4 from './assets/g4.jpg'
import g5 from './assets/g5.jpg'

export const images = { hero, about, film: [film1, film2, film3] }
export const nav = ['Home', 'About', 'Gallery', 'Skills', 'Experience', 'Showreel', 'Contact']
export const filters = ['All', 'Beach', 'Travel', 'Lifestyle', 'Portraits', 'Creative']
export const gallery = [
  { src: g2, alt: 'Profile view by the sea', cats: ['Beach', 'Portraits'], pos: '50% 25%' },
  { src: g3, alt: 'Walking on the beach', cats: ['Beach', 'Lifestyle', 'Travel'], pos: '50% 20%' },
  { src: g4, alt: 'Smiling beside coastal cliffs', cats: ['Portraits', 'Travel'], pos: '50% 60%' },
  { src: g5, alt: 'Seated on the rocks', cats: ['Beach', 'Creative'], pos: '55% 60%' },
  { src: g1, alt: 'Leaning on a motorcycle', cats: ['Lifestyle', 'Creative'], pos: '55% 35%' },
]
export const profile = [
  ['Age', '21 years'], ['Date of Birth', '9 March 2005'], ['Height', '5 ft 7 in (170 cm)'],
  ['Location', 'Visakhapatnam, Andhra Pradesh'], ['Languages', 'Telugu, English'],
  ['Education', 'B.Tech (Computer Science)'], ['Availability', 'Open for acting opportunities'],
]
export const skills = ['Acting (Interest)', 'Fitness', 'Facial Expressions', 'Comedy', 'Dance', 'Dialogue Delivery', 'Emotional Performance', 'Stage Performance', 'Bike Riding', 'Photography']
export const contact = { email: 'singireddysaikumar5279@gmail.com', phone: '+91 9704134879', phoneHref: '+919704134879', place: 'Visakhapatnam, Andhra Pradesh' }
export const bio = "A passionate and dedicated individual with a strong interest in acting and storytelling. I enjoy observing people, understanding emotions, and bringing authentic characters to life on screen."
