import { useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { useLenis } from './hooks/useLenis'
import { useReducedMotion } from './hooks/useReducedMotion'
import { Preloader } from './components/Preloader'
import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { LogoMaskTransition } from './components/LogoMaskTransition'
import { ExteriorSection } from './components/ExteriorSection'
import { PerformanceSection } from './components/PerformanceSection'
import { InteriorSection } from './components/InteriorSection'
import { RearSection } from './components/RearSection'
import { GallerySection } from './components/GallerySection'
import { FinaleSection } from './components/FinaleSection'
import { CHAPTERS } from './data/specs'

export default function App() {
  const reducedMotion = useReducedMotion()
  const [preloaderDone, setPreloaderDone] = useState(reducedMotion)
  const [preloaderKey, setPreloaderKey] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activeChapter, setActiveChapter] = useState<string>('hero')

  const isScrollLocked = !preloaderDone || lightboxOpen

  const { scrollTo } = useLenis({
    disabled: reducedMotion,
    locked: isScrollLocked,
  })

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true)
    requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [])

  const handleRestart = useCallback(() => {
    scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
    if (!reducedMotion) {
      setPreloaderDone(false)
      setPreloaderKey((prev) => prev + 1)
    } else {
      ScrollTrigger.refresh()
    }
  }, [reducedMotion, scrollTo])

  // Track global scroll progress and active chapter cleanly
  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll <= 0) {
        setScrollProgress(0)
        return
      }
      setScrollProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)))
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  // Active chapter observer via ScrollTrigger
  useEffect(() => {
    const triggers: ScrollTrigger[] = []

    CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id)
      if (!el) return
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveChapter(chapter.id),
          onEnterBack: () => setActiveChapter(chapter.id),
        }),
      )
    })

    const finaleEl = document.getElementById('finale')
    if (finaleEl) {
      triggers.push(
        ScrollTrigger.create({
          trigger: finaleEl,
          start: 'top 55%',
          onEnter: () => setActiveChapter('finale'),
          onLeaveBack: () => setActiveChapter('gallery'),
        }),
      )
    }

    // Refresh ScrollTrigger once web fonts settle so pin offsets never drift
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh()
      })
    }

    return () => {
      triggers.forEach((t) => t.kill())
    }
  }, [preloaderDone])

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#F2F1EE]">
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:border focus:border-[#BB0A30] focus:bg-[#050506] focus:px-4 focus:py-2 focus:text-xs focus:tracking-[0.2em] focus:text-[#F2F1EE] focus:uppercase"
      >
        Skip to experience
      </a>

      {!preloaderDone && (
        <Preloader
          key={preloaderKey}
          onComplete={handlePreloaderComplete}
          reducedMotion={reducedMotion}
        />
      )}

      <Navigation
        onNavigate={(target) => scrollTo(target)}
        scrollProgress={scrollProgress}
        activeChapter={activeChapter}
      />

      <main>
        <HeroSection reducedMotion={reducedMotion} />
        <LogoMaskTransition reducedMotion={reducedMotion} />
        <ExteriorSection reducedMotion={reducedMotion} />
        <PerformanceSection reducedMotion={reducedMotion} />
        <InteriorSection reducedMotion={reducedMotion} />
        <RearSection reducedMotion={reducedMotion} />
        <GallerySection
          reducedMotion={reducedMotion}
          onLightboxToggle={setLightboxOpen}
        />
      </main>

      <FinaleSection reducedMotion={reducedMotion} onRestart={handleRestart} />
    </div>
  )
}
