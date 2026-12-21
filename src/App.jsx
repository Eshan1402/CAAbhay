import SmoothScroll from './components/SmoothScroll'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Reasons from './components/Reasons'
import Services from './components/Services'
import Deadlines from './components/Deadlines'
import Process from './components/Process'
import Global from './components/Global'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SmoothScroll />
      <Nav />
      <main id="main">
        <Hero /><Reasons /><Services /><Deadlines /><Process /><Global /><Contact />
      </main>
      <Footer />
    </>
  )
}
