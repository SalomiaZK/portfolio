import { About, Contact, Experience, Footer, Header, Hero, Projects, Stack } from './components/Sections'

export default function App() {
  return (
    <>
      <a href="#projects" className="skip">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <About />
        <Stack />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
