import { useEffect, useMemo, useState } from 'react'
import { Categories } from './Categories.jsx'
import { ProductCard } from './ProductCard.jsx'
import { PRODUCTS } from '../lib/products.js'

export function MenuSection() {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')

  useEffect(() => {
    function onSearch(e) {
      setQuery(e.detail || '')
    }
    window.addEventListener('corner:search', onSearch)
    return () => window.removeEventListener('corner:search', onSearch)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      const byCat = active === 'all' || p.category === active
      const byText = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      return byCat && byText
    })
  }, [active, query])

  return (
    <section id="cardapio" className="container-x scroll-mt-20 py-14">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Cardapio</p>
          <h2 className="mt-1 font-display text-3xl tracking-wide sm:text-4xl">ESCOLHE O TEU FAVORITO</h2>
        </div>
        {query && (
          <button onClick={() => setQuery('')} className="chip hover:bg-white/10">
            Limpar pesquisa: {query}
          </button>
        )}
      </div>

      <Categories active={active} onChange={setActive} />

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-16 rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-white/70">Nenhum produto corresponde a tua pesquisa.</p>
        </div>
      )}

      <p className="mt-8 text-center text-[11px] text-white/40">
        Precos em Meticais (MT). Valores provisorios - sujeitos a confirmacao pelo proprietario.
      </p>
    </section>
  )
}
