import { Home, UtensilsCrossed, ShoppingBag, Phone } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'

export function MobileNav() {
  const { count, openCart } = useCart()

  function go(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-corner-black/95 backdrop-blur-xl md:hidden" aria-label="Navegacao principal">
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 pb-[env(safe-area-inset-bottom)] pt-2">
        <button onClick={() => go('top')} className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] text-white/70" aria-label="Inicio">
          <Home size={18} aria-hidden="true" />
          Inicio
        </button>
        <button onClick={() => go('cardapio')} className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] text-white/70" aria-label="Cardapio">
          <UtensilsCrossed size={18} aria-hidden="true" />
          Cardapio
        </button>
        <button
          onClick={openCart}
          className="relative -mt-5 grid h-14 w-14 place-items-center rounded-full bg-corner-red text-white shadow-lg shadow-corner-red/40"
          aria-label={`Carrinho, ${count} itens`}
        >
          <ShoppingBag size={22} aria-hidden="true" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-white px-1 text-[10px] font-bold text-corner-black">
              {count}
            </span>
          )}
        </button>
        <button onClick={() => go('contactos')} className="flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] text-white/70" aria-label="Contactos">
          <Phone size={18} aria-hidden="true" />
          Contactos
        </button>
      </div>
    </nav>
  )
}
