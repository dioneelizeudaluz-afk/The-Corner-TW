import { useEffect, useRef, useState } from 'react'
import { ChevronDown, RefreshCw } from 'lucide-react'
import { Link } from 'react-router-dom'

const VIDEO_SRC = '/assets/videos/burger.mp4'
const LOAD_TIMEOUT_MS = 4000

export function Hero() {
  const videoRef = useRef(null)
  const timeoutRef = useRef(null)
  const [showWarning, setShowWarning] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    setShowWarning(false)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)

    const el = videoRef.current
    if (!el) return undefined

    function clearWatchdog() {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
        timeoutRef.current = null
      }
    }

    function tryPlay() {
      clearWatchdog()
      setShowWarning(false)
      const node = videoRef.current
      if (!node) return
      const p = node.play()
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          /* autoplay bloqueado: poster continua visivel, sem aviso */
        })
      }
    }

    function onError() {
      clearWatchdog()
      setShowWarning(true)
    }

    el.addEventListener('loadeddata', tryPlay)
    el.addEventListener('canplay', tryPlay)
    el.addEventListener('error', onError)

    if (el.readyState >= 2) {
      tryPlay()
    } else {
      el.load()
      timeoutRef.current = setTimeout(() => {
        const node = videoRef.current
        if (node && node.readyState < 2) setShowWarning(true)
      }, LOAD_TIMEOUT_MS)
    }

    return () => {
      clearWatchdog()
      el.removeEventListener('loadeddata', tryPlay)
      el.removeEventListener('canplay', tryPlay)
      el.removeEventListener('error', onError)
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
        <div className="absolute inset-0 bg-gradient-to-b from-corner-black/60 via-corner-black/40 to-corner-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(213,43,32,0.15),transparent_65%)]" />
      </div>

      <div className="container-x flex min-h-[85vh] flex-col items-center justify-center py-20 text-center sm:min-h-[90vh]">
        
        {/* Logo em Destaque */}
        <div className="mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-corner-black shadow-2xl shadow-corner-orange/20 sm:h-40 sm:w-40 animate-floaty">
          <img 
            src="/assets/images/logo.png" 
            alt="The Corner Take Away Logo" 
            className="h-full w-full object-cover"
            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'grid'; }}
          />
          <div className="hidden h-full w-full place-items-center bg-corner-orange font-display text-4xl text-black" style={{ display: 'none' }}>TC</div>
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

        {showWarning && (
          <div className="mt-8 inline-flex max-w-md items-start gap-2 rounded-xl border border-corner-red/40 bg-corner-red/15 px-3 py-2 text-left text-xs text-white/90 backdrop-blur">
            <RefreshCw size={14} className="mt-0.5 shrink-0 text-corner-red" aria-hidden="true" />
            <span className="flex-1">
              Video nao carregou. Confirma que o ficheiro esta em{' '}
              <code className="rounded bg-black/40 px-1">public/assets/videos/burger.mp4</code>{' '}
              e reinicia o servidor.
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
