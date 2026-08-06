import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ParticleBackground from './components/ParticleBackground'
import MouseGlow from './components/MouseGlow'
import SmoothScroll from './components/SmoothScroll'
import './App.css'

function App() {
  // MouseGlow now handles its own cursor tracking internally via direct DOM
  // mutation — no state needed here, so no re-renders on every mousemove.
  return (
    <SmoothScroll>
      <LoadingScreen />
      <div className="relative min-h-screen bg-[#0B1120] text-[#F8FAFC] overflow-x-hidden">
        {/* Background Effects */}
        <ParticleBackground />
        <MouseGlow />

        {/* Main Content */}
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Education />
            <Certifications />
            <Contact />
          </main>
          <Footer />
        </div>

        {/* Scroll to top button */}
        <ScrollToTop />
      </div>
    </SmoothScroll>
  )
}

export default App
