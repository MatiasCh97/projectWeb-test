import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Service from "./components/Service"
import Services from "./components/Services"
import Projects from "./components/Projects"
import About from "./components/About"
import Contact from "./components/Contact"
import ScrollProgress from "./components/ScrollProgress"

export default function Home() {
  return (
    <main className="bg-black text-white">
      <Navbar />
      <Hero />
      <Service />
      <Services />
      <Projects />
      <About />
      <Contact />
<ScrollProgress />
    </main>
  )
}