import { useRef } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import HackerTypes from './components/HackerTypes/HackerTypes'
import ToolsSection from './components/ToolsSection/ToolsSection'
import TipsSection from './components/TipsSection/TipsSection'
import Footer from './components/Footer/Footer'
import AnimatedBackground from './components/AnimatedBackground/AnimatedBackground'
import WhiteHat from './pages/WhiteHat'
import BlackHat from './pages/BlackHat'
import GrayHat from './pages/GrayHat'
import ScriptKiddies from './pages/ScriptKiddies'
import Hacktivists from './pages/Hacktivists'
import StateSponsored from './pages/StateSponsored'
import Carrier from './pages/Carrier'
import About from './pages/About'
import './App.css'

function HomePage() {
  const hackerTypesRef = useRef(null)
  const toolsRef = useRef(null)
  const tipsRef = useRef(null)

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="App">
      <AnimatedBackground />
      <Header scrollToSection={scrollToSection} sectionRefs={{ hackerTypesRef, toolsRef, tipsRef }} />
      <Hero scrollToSection={scrollToSection} sectionRefs={{ hackerTypesRef }} />
      <div ref={hackerTypesRef}>
        <HackerTypes />
      </div>
      <div ref={toolsRef}>
        <ToolsSection />
      </div>
      <div ref={tipsRef}>
        <TipsSection />
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/white-hat" element={<WhiteHat />} />
        <Route path="/black-hat" element={<BlackHat />} />
        <Route path="/gray-hat" element={<GrayHat />} />
        <Route path="/script-kiddies" element={<ScriptKiddies />} />
        <Route path="/hacktivists" element={<Hacktivists />} />
        <Route path="/state-sponsored" element={<StateSponsored />} />
        <Route path="/about" element={<About />} />
        <Route path="/Carrier" element={<Carrier />} />
      </Routes>
    </Router>
  )
}

export default App