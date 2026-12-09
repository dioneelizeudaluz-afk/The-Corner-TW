import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Categories } from '../components/Categories.jsx'
import { ProductCard } from '../components/ProductCard.jsx'
import { PRODUCTS } from '../lib/products.js'

export default function MenuPage() {
  const [active, setActive] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRODUCTS.filter((p) => {
      const byCat = active === 'all' || p.category === active
      const byText = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      return byCat && byText
    })
  }, [active, query])

  return (
    <div className="container-x py-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-corner-red">Menu</p>
        <h1 className="mt-1 font-display text-4xl tracking-wide sm:text-5xl">O NOSSO MENU</h1>
        <p className="mt-2 max-w-xl text-sm text-white/60">
          Escolhe a categoria e adiciona os teus favoritos ao carrinho.
        </p>
      </header>

      <div className="mb-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
        <Search size={16} className="text-white/60" aria-hidden="true" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pesquisar no menu..."
          className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
          aria-label="Pesquisar no menu"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="text-xs text-white/60 hover:text-white"
            aria-label="Limpar pesquisa"
          >
            Limpar
          </button>
        )}
      </div>

      <Categories active={active} onChange={setActive} />

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-10 text-center">
          <p className="text-white/70">Nenhum produto corresponde a tua pesquisa.</p>
        </div>
      )}

      <p className="mt-10 text-center text-[11px] text-white/40">
        Precos em Meticais (MT). Valores provisorios - sujeitos a confirmacao pelo proprietario.
      </p>
    </div>
  )
}
