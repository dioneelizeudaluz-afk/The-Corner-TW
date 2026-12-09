import { useEffect, useRef, useState } from 'react'
import { ChevronDown, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'

const VIDEO_SRC = '/assets/videos/burger.mp4'

function probeVideo(src) {
  return new Promise((resolve) => {
    if (typeof fetch !== 'function') {
      resolve(true)
      return
    }
    fetch(src, { method: 'HEAD' })
      .then((res) => resolve(res.ok))
      .catch(() => resolve(false))
  })
}

export function Hero() {
  const videoRef = useRef(null)
  const [showWarning, setShowWarning] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    setShowWarning(false)

    probeVideo(VIDEO_SRC).then((exists) => {
      if (cancelled) return
      if (!exists) {
        setShowWarning(true)
        return
      }
      const el = videoRef.current
      if (!el) return
      el.load()
      const playPromise = el.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          /* autoplay bloqueado: sem acao, poster fica visivel */
        })
      }
    })

    return () => {
      cancelled = true
    }
  }, [attempt])

  function retry() {
    setAttempt((n) => n + 1)
  }

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <video
          key={attempt}
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1600&q=70"
          aria-hidden="true"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-corner-black/70 via-corner-black/55 to-corner-black" />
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
          <Link to="/menu" className="btn-primary">
            Explorar Menu
          </Link>
          <span className="chip">Machava-Sede, Matola</span>
        </div>

        {showWarning && (
          <div className="mt-6 inline-flex max-w-md items-start gap-2 rounded-xl border border-corner-red/40 bg-corner-red/10 px-3 py-2 text-xs text-white/80">
            <RefreshCw size={14} className="mt-0.5 shrink-0 text-corner-red" aria-hidden="true" />
            <span className="flex-1">
              Video nao encontrado. Confirma que o ficheiro esta em{' '}
              <code className="rounded bg-black/40 px-1">public/assets/videos/burger.mp4</code>.
            </span>
            <button
              onClick={retry}
              className="shrink-0 rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-bold uppercase hover:bg-white/10"
            >
              Retry
            </button>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 animate-floaty">
        <ChevronDown size={22} aria-hidden="true" />
      </div>
    </section>
  )
}
