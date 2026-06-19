import Noise from './components/Noise'
import Hero from './components/Hero'
import About from './components/About'
import Collection from './components/Collection'
import Cta from './components/Cta'

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-background text-cream">
      {/* Fixed, full-viewport film grain above all content; never blocks input. */}
      <div className="pointer-events-none fixed inset-0 z-50">
        <Noise patternAlpha={77} patternRefreshInterval={3} />
      </div>

      <Hero />
      <About />
      <Collection />
      <Cta />
    </div>
  )
}
