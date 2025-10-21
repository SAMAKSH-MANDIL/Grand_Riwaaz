import Navbar from '../app/components/Navbar'
import Hero from '../app/components/Hero'
import About from '../app/components/About'
import CitySearch from '../app/components/CitySearch'
import Services from '../app/components/Services'
import Gallery from '../app/components/Gallery'
import Footer from '../app/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <CitySearch />
      <Services />
      <Gallery />
      <Footer />
    </main>
  )
}
