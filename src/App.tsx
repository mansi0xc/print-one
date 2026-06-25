import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Collection from './components/Collection'
import Achievements from './components/Achievements'
import Cta from './components/Cta'

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-background text-cream">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Collection />
      <Achievements />
      <Cta />
    </div>
  )
}
