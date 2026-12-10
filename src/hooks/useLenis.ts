import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../lib/gsap'

interface UseLenisOptions {
  disabled?: boolean
  locked?: boolean
}

export function useLenis({ disabled = false, locked = false }: UseLenisOptions) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (disabled) {
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      duration: 1.28,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.35,
      autoRaf: false,
    })

    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.off('scroll', ScrollTrigger.update)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [disabled])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) {
      document.documentElement.style.overflow = locked ? 'hidden' : ''
      return
    }
    if (locked) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [locked])

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, options?: { immediate?: boolean; offset?: number }) => {
      const lenis = lenisRef.current
      if (lenis && !disabled) {
        lenis.scrollTo(target, {
          immediate: options?.immediate ?? false,
          offset: options?.offset ?? 0,
          duration: options?.immediate ? 0 : 1.4,
        })
        return
      }

      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' })
      } else if (typeof target === 'string') {
        const el = document.querySelector(target)
        el?.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' })
      } else {
        target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' })
      }
    },
    [disabled],
  )

  return { lenisRef, scrollTo }
}
