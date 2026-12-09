import { ChevronDown } from 'lucide-react'

export function Hero() {
  function scrollToMenu() {
    const el = document.getElementById('cardapio')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=70"
          aria-hidden="true"
        >
          <source src="/assets/videos/burger.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-corner-black/70 via-corner-black/60 to-corner-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(213,43,32,0.18),transparent_60%)]" />
      </div>

      <div className="container-x flex min-h-[78vh] flex-col justify-center py-20 sm:min-h-[86vh]">
        <p className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-corner-red" />
          THE CORNER TAKE AWAY
        </p>
        <h1 className="font-display text-5xl leading-[0.95] tracking-wide sm:text-6xl lg:text-7xl">
          O SABOR QUE<br />NAO SE ESQUECE.
        </h1>
        <p className="mt-5 max-w-xl text-base text-white/80 sm:text-lg">
          Hamburgueres, hot dogs e muito mais. Prepara-te para descobrir o verdadeiro sabor!
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button onClick={scrollToMenu} className="btn-primary">
            Explorar Cardapio
          </button>
          <span className="chip">Machava-Sede, Matola</span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 animate-floaty">
        <ChevronDown size={22} aria-hidden="true" />
      </div>
    </section>
  )
}
