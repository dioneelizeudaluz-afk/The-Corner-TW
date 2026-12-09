import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { MenuSection } from './components/MenuSection.jsx'
import { PromoSection } from './components/PromoSection.jsx'
import { LocationSection } from './components/LocationSection.jsx'
import { Footer } from './components/Footer.jsx'
import { CartDrawer } from './components/CartDrawer.jsx'
import { MobileNav } from './components/MobileNav.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-corner-black pb-24 md:pb-0">
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <PromoSection />
        <LocationSection />
      </main>
      <Footer />
      <CartDrawer />
      <MobileNav />
    </div>
  )
}
