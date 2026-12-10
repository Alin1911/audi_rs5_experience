import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap'
import { GALLERY_PLATES } from '../data/assets'

interface GallerySectionProps {
  reducedMotion: boolean
  onLightboxToggle: (open: boolean) => void
}

export function GallerySection({ reducedMotion, onLightboxToggle }: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement | null>(null)
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const openLightbox = useCallback(
    (index: number, triggerEl: HTMLButtonElement | null) => {
      lastTriggerRef.current = triggerEl
      setActiveIndex(index)
      onLightboxToggle(true)
    },
    [onLightboxToggle],
  )

  const closeLightbox = useCallback(() => {
    setActiveIndex(null)
    onLightboxToggle(false)
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus()
    })
  }, [onLightboxToggle])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PLATES.length) % GALLERY_PLATES.length,
    )
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PLATES.length))
  }, [])

  useEffect(() => {
    if (activeIndex === null) return

    requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeLightbox()
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        goPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        goNext()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeIndex, closeLightbox, goNext, goPrev])

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || reducedMotion) return

      // Masked headline lines + laser-drawn divider
      gsap.from(section.querySelectorAll('[data-gallery-line]'), {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section.querySelector('[data-gallery-header]'),
          start: 'top 84%',
          once: true,
        },
      })

      gsap.fromTo(
        section.querySelector('[data-gallery-rule]'),
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('[data-gallery-header]'),
            start: 'top 84%',
            once: true,
          },
        },
      )

      // Curtain clip-path + inner image de-zoom on each archive plate
      section.querySelectorAll<HTMLElement>('[data-gallery-plate]').forEach((plate, idx) => {
        const img = plate.querySelector('img')

        gsap.fromTo(
          plate,
          { clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.2 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.95,
            delay: (idx % 2) * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: plate,
              start: 'top 88%',
              once: true,
            },
          },
        )

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1.0,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: plate,
                start: 'top 88%',
                once: true,
              },
            },
          )
        }
      })
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  const activePlate = activeIndex !== null ? GALLERY_PLATES[activeIndex] : null

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-label="Editorial Photography Gallery"
      className="relative w-full scroll-mt-20 bg-[#050506] py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <div
          data-gallery-header
          className="relative mb-14 flex flex-col justify-between gap-6 pb-10 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="rs-rhombus inline-block h-3 w-1.5 bg-[#BB0A30]" />
              <span className="text-[11px] font-medium tracking-[0.28em] text-[#9399A1] uppercase">
                Photographic Archive
              </span>
            </div>
            <h2 className="font-display text-[clamp(3rem,7.5vw,7rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[#F2F1EE] uppercase">
              <span className="block overflow-hidden">
                <span data-gallery-line className="block will-change-transform">
                  STUDIES IN
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-gallery-line className="block will-change-transform">
                  DAYTONA GREY.
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#9399A1]">
            Select any plate to inspect in fullscreen. Use left and right arrow keys to navigate
            the archive.
          </p>

          <div
            data-gallery-rule
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-white/15"
          />
        </div>

        {/* Asymmetric brutalist editorial grid */}
        <div
          data-gallery-grid
          className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6"
        >
          {GALLERY_PLATES.map((plate, index) => (
            <button
              key={plate.id}
              type="button"
              data-gallery-plate
              onClick={(e) => openLightbox(index, e.currentTarget)}
              aria-label={`Inspect plate ${plate.index}: ${plate.title}`}
              className={`group relative overflow-hidden border border-white/10 bg-[#0D0F11] text-left will-change-[clip-path] focus-visible:outline-none ${plate.aspectClass}`}
            >
              <img
                src={plate.src}
                alt={plate.alt}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: plate.objectPosition ?? 'center center' }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-[#050506]/15 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95"
              />

              <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-white/20 bg-[#050506]/65 text-[#F2F1EE] opacity-80 transition-all duration-300 group-hover:border-[#BB0A30] group-hover:bg-[#BB0A30] group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <div>
                  <span className="tabular-nums-tight text-[11px] font-medium tracking-[0.24em] text-[#BB0A30]">
                    PLATE {plate.index}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-[0.03em] text-[#F2F1EE] uppercase md:text-3xl">
                    {plate.title}
                  </h3>
                  <p className="mt-1 hidden text-xs text-[#9399A1] sm:block">{plate.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen accessible Lightbox */}
      {activePlate && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Fullscreen view: ${activePlate.title}`}
          data-lenis-prevent
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050506]/98 px-4 py-5 backdrop-blur-md md:px-10 md:py-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox()
          }}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-4">
              <span className="tabular-nums-tight text-xs font-medium tracking-[0.26em] text-[#BB0A30]">
                {activePlate.index} / 0{GALLERY_PLATES.length}
              </span>
              <span className="font-display text-xl font-bold tracking-[0.06em] text-[#F2F1EE] uppercase md:text-2xl">
                {activePlate.title}
              </span>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close fullscreen gallery"
              className="flex h-10 w-10 items-center justify-center border border-white/20 bg-[#050506] text-[#F2F1EE] transition-colors hover:border-[#BB0A30] hover:bg-[#BB0A30]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photograph"
              className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center border border-white/15 bg-[#050506]/80 text-[#F2F1EE] transition-colors hover:border-[#BB0A30] hover:bg-[#BB0A30] md:left-2"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <img
              src={activePlate.src}
              alt={activePlate.alt}
              className="max-h-[74svh] max-w-full object-contain select-none"
            />

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photograph"
              className="absolute right-0 z-10 flex h-12 w-12 items-center justify-center border border-white/15 bg-[#050506]/80 text-[#F2F1EE] transition-colors hover:border-[#BB0A30] hover:bg-[#BB0A30] md:right-2"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-col justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
            <p className="text-sm text-[#F2F1EE]/90">{activePlate.caption}</p>
            <p className="text-xs tracking-[0.16em] text-[#9399A1] uppercase">
              {activePlate.detail}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
