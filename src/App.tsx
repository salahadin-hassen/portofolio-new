import Hero from './components/Hero'
import Projects from './components/Projects'
import Capabilities from './components/Capabilities'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <div id="top">
      <Hero />
      <main>
        <Projects />
        <Capabilities />
        <About />
      </main>
      <Contact />
    </div>
  )
}
