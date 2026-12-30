import { useEffect } from 'react'
import SmoothScroll from './components/SmoothScroll'
import Scene from './components/Scene'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Reasons from './components/Reasons'
import Services from './components/Services'
import Process from './components/Process'
import Global from './components/Global'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Legal from './components/Legal'
import { PAGE } from './site'
import { LEGAL } from './legal'

export default function App() {
  // The browser looks for #contact before React has drawn it, so links from the legal pages jump here, once the fonts have set the layout.
  useEffect(() => {
    const el = !PAGE && document.getElementById(location.hash.slice(1))
    if (el) document.fonts.ready.then(() => requestAnimationFrame(() => el.scrollIntoView()))
  }, [])
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SmoothScroll />
      {!PAGE && <Scene />}
      <Nav />
      {PAGE ? <Legal {...LEGAL[PAGE]} /> : (
        <main id="main">
          <Hero /><Reasons /><Services /><Process /><Global /><Contact />
        </main>
      )}
      <Footer />
    </>
  )
}
