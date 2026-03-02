import React, { useEffect } from 'react'
import LuxuryNavbar from './components/LuxuryNavbar'
import LuxuryHero from './components/LuxuryHero'
import StudioPhilosophy from './components/StudioPhilosophy'
import MasonryGallery from './components/MasonryGallery'
import ExpandedProjects from './components/ExpandedProjects'
import LuxuryFooter from './components/LuxuryFooter'
import './index.css'

function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-studio-bg text-studio-text selection:bg-studio-accent selection:text-studio-bg font-outfit overflow-x-hidden">
      <LuxuryNavbar />
      <main>
        <LuxuryHero />
        <StudioPhilosophy />
        <MasonryGallery />
        <ExpandedProjects />
      </main>
      <LuxuryFooter />
    </div>
  )
}

export default App
