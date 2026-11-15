import { useEffect, useRef } from 'react'
import AOS from 'aos'
import GoogleAnalytics from './components/GoogleAnalytics'

// import aos styles
import 'aos/dist/aos.css'

import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Masonry from './components/Masonry'
// import Contact from './components/Contact'
import Footer from './components/Footer'
import usePalette from './hooks/usePalette'

function App() {
  const initialized = useRef(false)
  const { palette, setPalette } = usePalette()

  useEffect(() => {
    // Prevent double initialization in React StrictMode
    if (initialized.current) return
    initialized.current = true

    // Initialize AOS with options
    AOS.init({
      duration: 800,
      easing: 'ease-in-out',
      once: false,
      offset: 50,
      disable: false,
    })
  }, [])

  return (
    <div className="app">
      <GoogleAnalytics />
      <Header palette={palette} onPaletteChange={setPalette} />
      <main>
        <Hero />
        <About />
        <Masonry />
        <Projects />
        <Experience />
        {/* <Contact /> */}
      </main>
      <Footer />
    </div>
  )
}

export default App
