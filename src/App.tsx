import Hero from './components/Hero'
import Work from './components/Work'
import Lab from './components/Lab'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <div id="top">
      <Hero />
      <main>
        <Work />
        <Lab />
        <About />
      </main>
      <Contact />
    </div>
  )
}
