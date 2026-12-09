import { Link } from 'react-router-dom'

export function PromoSection() {
  return (
    <section className="container-x py-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-corner-darkred via-corner-black to-corner-black p-8 sm:p-12">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-corner-red/30 blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-6 sm:grid-cols-2 sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Destaques</p>
            <h2 className="mt-2 font-display text-3xl leading-tight tracking-wide sm:text-4xl">
              OS SABORES QUE MERECEM<br />A TUA ATENCAO.
            </h2>
            <p className="mt-3 max-w-md text-sm text-white/70">
              Hamburgueres artesanais, hot dogs generosos e acompanhamentos feitos no momento. Uma experiencia The Corner em cada mordida.
            </p>
            <Link to="/menu" className="mt-6 btn-primary">Ver Menu Completo</Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=70"
              alt="Hamburguer artesanal The Corner"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-corner-black/60 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  )
}
