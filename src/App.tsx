import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Work } from './components/Work'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Interests } from './components/Interests'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Projects />
        <Education />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
