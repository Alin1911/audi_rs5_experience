import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import { ASSETS } from '../data/assets'

interface PreloaderProps {
  onComplete: () => void
  reducedMotion: boolean
}

export function Preloader({ onComplete, reducedMotion }: PreloaderProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null)
  const barRef = useRef<HTMLDivElement | null>(null)
  const wordmarkRef = useRef<HTMLDivElement | null>(null)
  const [progress, setProgress] = useState(0)
  const finishedRef = useRef(false)

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    let loadedCount = 0
    const essentialImages = [ASSETS.images.heroDark, ASSETS.images.hero]
    const totalTasks = essentialImages.length + 1 // +1 for hero video metadata
    let currentProgress = 0
    let targetProgress = 18

    const bumpProgress = () => {
      loadedCount += 1
      targetProgress = Math.min(100, Math.round((loadedCount / totalTasks) * 100))
    }

    // Preload essential hero still frames
    essentialImages.forEach((src) => {
      const img = new Image()
      img.onload = bumpProgress
      img.onerror = bumpProgress
      img.src = src
    })

    // Preload only hero video metadata (non-blocking)
    const videoProbe = document.createElement('video')
    videoProbe.preload = 'metadata'
    videoProbe.muted = true
    videoProbe.playsInline = true
    let videoDone = false
    const markVideoDone = () => {
      if (videoDone) return
      videoDone = true
      bumpProgress()
    }
    videoProbe.addEventListener('loadedmetadata', markVideoDone, { once: true })
    videoProbe.addEventListener('error', markVideoDone, { once: true })
    videoProbe.src = ASSETS.videos.heroReveal

    const finish = () => {
      if (finishedRef.current) return
      finishedRef.current = true
      setProgress(100)

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete()
        },
      })

      if (barRef.current) {
        tl.to(barRef.current, {
          scaleX: 1,
          duration: 0.25,
          ease: 'power2.out',
        })
      }

      if (wordmarkRef.current) {
        tl.to(
          wordmarkRef.current,
          {
            y: -24,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.inOut',
          },
          '+=0.08',
        )
      }

      if (overlayRef.current) {
        tl.to(
          overlayRef.current,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '-=0.3',
        )
      }
    }

    // Smooth visual progress ramp
    const interval = window.setInterval(() => {
      currentProgress += (targetProgress - currentProgress) * 0.22 + 2.4
      if (currentProgress >= 99 && loadedCount >= totalTasks) {
        window.clearInterval(interval)
        finish()
      } else {
        setProgress(Math.min(99, Math.round(currentProgress)))
      }
    }, 35)

    // Hard cap so loading screen never blocks indefinitely
    const maxTimeout = window.setTimeout(() => {
      window.clearInterval(interval)
      finish()
    }, 2000)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(maxTimeout)
      videoProbe.removeEventListener('loadedmetadata', markVideoDone)
      videoProbe.removeEventListener('error', markVideoDone)
      videoProbe.src = ''
    }
  }, [onComplete, reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-live="polite"
      aria-label="Loading 2024 Audi RS 5 Sportback experience"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050506] px-6 py-8 md:px-12 md:py-10"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
    >
      <div className="flex items-center justify-between text-xs tracking-[0.22em] text-[#9399A1] uppercase">
        <span>Audi Sport</span>
        <span className="tabular-nums-tight text-[#F2F1EE]">B9.5 · 2024</span>
      </div>

      <div ref={wordmarkRef} className="mx-auto flex flex-col items-center">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="rs-rhombus inline-block h-11 w-5 bg-[#BB0A30] md:h-16 md:w-7"
          />
          <span className="font-display text-6xl font-bold tracking-[0.06em] text-[#F2F1EE] uppercase md:text-8xl">
            RS 5
          </span>
        </div>
        <p className="mt-3 text-xs tracking-[0.34em] text-[#9399A1] uppercase">
          Sportback
        </p>
      </div>

      <div className="mx-auto w-full max-w-md">
        <div className="mb-3 flex items-center justify-between text-[11px] tracking-[0.2em] text-[#9399A1] uppercase">
          <span>Preparing Stage</span>
          <span className="tabular-nums-tight text-[#F2F1EE]">
            {String(progress).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-[2px] w-full overflow-hidden bg-white/10">
          <div
            ref={barRef}
            className="h-full origin-left bg-[#BB0A30] transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  )
}
