import { useState, useCallback } from 'react'
import Intro from './components/Intro'
import Navbar from './components/NavBar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Featured from './components/Featured'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'


function App() {
  const [introComplete, setIntroComplete] = useState(false)

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true)
  }, [])

  return (
    <>
      {!introComplete && (
        <Intro onComplete={handleIntroComplete} />
      )}

      <div className={introComplete ? 'website-visible' : 'website-hidden'}>
        <Navbar />
        <Hero />
        <About />
        <Menu />
        <Featured />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App

