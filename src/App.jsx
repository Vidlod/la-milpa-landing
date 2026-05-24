import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#1A1A1A', color: '#F5F0E8' }}>
      <Navbar />
      <Hero />
      <Services />
      <Menu />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
