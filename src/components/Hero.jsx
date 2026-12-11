import { ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import logoImg from '../assets/logo.png'

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-corner-black">
        <img
          src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=80"
          alt="Hamburguer artesanal The Corner"
          className="h-full w-full object-cover"
          loading="eager"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-corner-black/80 via-corner-black/50 to-corner-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,122,0,0.10),transparent_65%)" />
      </div>

      <div className="container-x flex min-h-[85vh] flex-col items-center justify-center py-20 text-center sm:min-h-[90vh]">
        
        {/* Logo em Destaque */}
        <div className="relative mb-6 flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-corner-black shadow-2xl shadow-corner-orange/30 sm:h-44 sm:w-44 animate-floaty bg-corner-orange">
          <div className="absolute inset-0 flex items-center justify-center font-display text-5xl text-black">TC</div>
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

        <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-corner-orange animate-pulse" />
          THE CORNER TAKE AWAY
        </p>
        <h1 className="font-display text-5xl leading-[0.95] tracking-wide text-white drop-shadow-2xl sm:text-6xl lg:text-7xl">
          O SABOR QUE<br />NAO SE ESQUECE.
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/90 sm:text-lg drop-shadow-md">
          Hamburgueres, hot dogs e muito mais. Prepara-te para descobrir o verdadeiro sabor!
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link to="/menu" className="btn-primary">
            Explorar Menu
          </Link>
          <span className="chip backdrop-blur-md bg-black/40 border-white/20 text-white">Machava-Sede, Matola</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 animate-floaty">
        <ChevronDown size={22} aria-hidden="true" />
      </div>
    </section>
  )
}
