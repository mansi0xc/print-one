import TextureOverlay from './components/TextureOverlay'
import Hero from './components/Hero'
import About from './components/About'
import Collection from './components/Collection'
import Cta from './components/Cta'

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-background text-cream">
      <TextureOverlay />
      <Hero />
      <About />
      <Collection />
      <Cta />
    </div>
  )
}
