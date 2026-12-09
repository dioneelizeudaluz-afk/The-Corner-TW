import { Home, UtensilsCrossed, ShoppingBag, Phone } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export function MobileNav() {
  const { count } = useCart()

  const base = 'flex flex-col items-center gap-0.5 px-3 py-1.5 text-[10px] transition-colors'
  const idle = 'text-white/60 hover:text-white'
  const active = 'text-white'

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-corner-black/95 backdrop-blur-xl md:hidden"
      aria-label="Navegacao principal"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 pb-[env(safe-area-inset-bottom)] pt-2">
        <NavLink
          to="/"
          end
          className={({ isActive }) => base + ' ' + (isActive ? active : idle)}
          aria-label="Inicio"
        >
          <Home size={18} aria-hidden="true" />
          Inicio
        </NavLink>

        <NavLink
          to="/menu"
          className={({ isActive }) => base + ' ' + (isActive ? active : idle)}
          aria-label="Menu"
        >
          <UtensilsCrossed size={18} aria-hidden="true" />
          Menu
        </NavLink>

        <NavLink
          to="/carrinho"
          className={({ isActive }) =>
            'relative -mt-5 grid h-14 w-14 place-items-center rounded-full shadow-lg shadow-corner-orange/40 transition-colors ' +
            (isActive ? 'bg-corner-yellow text-black' : 'bg-corner-orange text-black')
          }
          aria-label={`Carrinho, ${count} itens`}
        >
          <ShoppingBag size={22} aria-hidden="true" />
          {count > 0 && (
            <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-white px-1 text-[10px] font-bold text-corner-black">
              {count}
            </span>
          )}
        </NavLink>

        <NavLink
          to="/contactos"
          className={({ isActive }) => base + ' ' + (isActive ? active : idle)}
          aria-label="Contactos"
        >
          <Phone size={18} aria-hidden="true" />
          Contactos
        </NavLink>
      </div>
    </nav>
  )
}
