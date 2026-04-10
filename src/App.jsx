import './App.css'
import MouseGlow from './components/MouseGlow'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Engine from './components/Engine'
import Demo from './components/Demo'
import Showcase from './components/Showcase'
import Radar from './components/Radar'
import Marquee from './components/Marquee'
import Join from './components/Join'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <MouseGlow />
      <Nav />
      <Hero />
      <div className="sec-line" />
      <Engine />
      <div className="sec-line" />
      <Demo />
      <div className="sec-line" />
      <Showcase />
      <div className="sec-line" />
      <Radar />
      <Marquee />
      <Join />
      <Footer />
    </>
  )
}

export default App
