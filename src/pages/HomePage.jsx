import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero.jsx'
import { PromoSection } from '../components/PromoSection.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { PRODUCTS } from '../lib/products.js'

const DESTAQUES = ['b5', 's4', 'h4', 'p1']

export default function HomePage() {
  const featured = PRODUCTS.filter((p) => DESTAQUES.includes(p.id))

  return (
    <>
      <Hero />

      <section className="container-x py-14">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Destaques</p>
            <h2 className="mt-1 font-display text-3xl tracking-wide sm:text-4xl">OS MAIS PEDIDOS</h2>
          </div>
          <Link to="/menu" className="btn-ghost self-start text-xs sm:self-auto">
            Ver Menu Completo
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <PromoSection />
    </>
  )
}
