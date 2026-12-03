import { About, Contact, Experience, Header, Hero, Projects, Stack } from './components/Sections'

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
      <footer>© {new Date().getFullYear()} · Built with React and TypeScript</footer>
    </>
  )
}
