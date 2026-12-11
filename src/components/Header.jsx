import { ShoppingBag, Menu, X, Home, UtensilsCrossed, Phone } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import logoImg from '../assets/logo.png'

export function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  const linkBase = 'rounded-full px-4 py-2 text-sm font-medium transition'
  const linkIdle = 'text-white/70 hover:text-white'
  const linkActive = 'bg-white/10 text-white'

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-corner-black/85 backdrop-blur-xl">
      <div className="container-x flex h-16 items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/10 shadow-lg bg-corner-orange">
            <div className="absolute inset-0 flex items-center justify-center font-display text-lg text-black">TC</div>
            <img 
              src={logoImg} 
              alt="The Corner Take Away Logo" 
              className="relative z-10 h-full w-full object-cover opacity-0 transition-opacity duration-300"
              loading="eager"
              fetchpriority="high"
              onLoad={(e) => { e.currentTarget.classList.remove('opacity-0'); }}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
          <span className="hidden font-display text-xl tracking-wide sm:block">THE CORNER</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegacao principal">
          <NavLink
            to="/"
            end
            className={({ isActive }) => linkBase + ' ' + (isActive ? linkActive : linkIdle)}
          >
            Inicio
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => linkBase + ' ' + (isActive ? linkActive : linkIdle)}
          >
            Menu
          </NavLink>
          <NavLink
            to="/contactos"
            className={({ isActive }) => linkBase + ' ' + (isActive ? linkActive : linkIdle)}
          >
            Contactos
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/menu" className="hidden btn-ghost !px-4 !py-2 text-xs sm:inline-flex">
            Ver Menu
          </Link>
          <Link
            to="/carrinho"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10"
            aria-label={`Carrinho, ${count} itens`}
          >
            <ShoppingBag size={18} aria-hidden="true" />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-corner-orange px-1 text-[10px] font-bold text-black animate-pop">
                {count}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white md:hidden"
            aria-label="Abrir menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-corner-black px-4 py-4 md:hidden">
          <div className="grid gap-2">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
            >
              <Home size={16} aria-hidden="true" /> Inicio
            </Link>
            <Link
              to="/menu"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
            >
              <UtensilsCrossed size={16} aria-hidden="true" /> Menu
            </Link>
            <Link
              to="/contactos"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm"
            >
              <Phone size={16} aria-hidden="true" /> Contactos
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
