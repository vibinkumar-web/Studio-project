import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import IntroSection from './components/IntroSection'
import About from './components/About'
import Services from './components/Services'
import Portfolio from './components/Portfolio'
import Footer from './components/Footer'
import './index.css'

function App() {
  return (
    <div className="min-h-screen bg-studio-beige text-studio-black selection:bg-studio-black selection:text-studio-beige">
      <Navbar />
      <main>
        <Hero />
        <IntroSection />
        <About />
        <Services />
        <Portfolio />
      </main>
      <Footer />
    </div>
  )
}

export default App
