import { CtaBanner } from "./components/site/CtaBanner"
import { Footer } from "./components/site/Footer"
import { Gallery } from "./components/site/Gallery"
import { Header } from "./components/site/Header"
import { Hero } from "./components/site/Hero"
import { Services } from "./components/site/Services"

export function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  )
}

export default App
