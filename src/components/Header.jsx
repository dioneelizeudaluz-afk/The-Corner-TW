import { ShoppingBag, Search, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export function Header() {
  const { count, openCart } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')

  function scrollToMenu() {
    const el = document.getElementById('cardapio')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  function onSubmit(e) {
    e.preventDefault()
    if (query.trim()) {
      const el = document.getElementById('cardapio')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.dispatchEvent(new CustomEvent('corner:search', { detail: query.trim() }))
    }
    setMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-corner-black/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-corner-red text-white font-display text-lg">TC</span>
          <span className="hidden sm:block font-display text-xl tracking-wide">THE CORNER</span>
        </a>

        <form onSubmit={onSubmit} className="hidden md:flex flex-1 max-w-md items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
          <Search size={16} className="text-white/60" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar no cardapio..."
            className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
            aria-label="Pesquisar no cardapio"
          />
        </form>

        <div className="flex items-center gap-2">
          <button onClick={scrollToMenu} className="hidden sm:inline-flex btn-ghost !px-4 !py-2 text-xs">
            Ver Cardapio
          </button>
          <button
            onClick={openCart}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10"
            aria-label={`Abrir carrinho, ${count} itens`}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-corner-red px-1 text-[10px] font-bold animate-pop">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-corner-black px-4 py-4">
          <form onSubmit={onSubmit} className="mb-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
            <Search size={16} className="text-white/60" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Pesquisar..."
              className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
              aria-label="Pesquisar"
            />
          </form>
          <button onClick={scrollToMenu} className="btn-primary w-full">
            Explorar Cardapio
          </button>
        </div>
      )}
    </header>
  )
}
