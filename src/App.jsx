import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Benefits from './components/Benefits'
import HowItWorks from './components/HowItWorks'
import AffiliateLinks from './components/AffiliateLinks'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="App">
      <Hero />
      <About />
      <Benefits />
      <HowItWorks />
      <AffiliateLinks />
      <Footer />
    </div>
  )
}

export default App
