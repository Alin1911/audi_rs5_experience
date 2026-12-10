import { useRef } from 'react'
import { RotateCcw } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'

interface FinaleSectionProps {
  reducedMotion: boolean
  onRestart: () => void
}

export function FinaleSection({ reducedMotion, onRestart }: FinaleSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const litLayerRef = useRef<HTMLImageElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || reducedMotion) return

      if (litLayerRef.current) {
        gsap.fromTo(
          litLayerRef.current,
          { opacity: 0.12, scale: 1.09 },
          {
            opacity: 0.96,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 92%',
              end: 'top 18%',
              scrub: 0.75,
            },
          },
        )
      }

      gsap.from(section.querySelectorAll('[data-finale-line]'), {
        yPercent: 110,
        duration: 1.0,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 82%',
          once: true,
        },
      })

      if (contentRef.current) {
        gsap.from(contentRef.current.querySelectorAll('[data-finale-fade]'), {
          opacity: 0,
          y: 26,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            once: true,
          },
        })
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <footer
      id="finale"
      ref={sectionRef}
      aria-label="Finale and Experience Restart"
      className="relative flex min-h-svh w-full flex-col justify-between overflow-hidden bg-[#050506]"
    >
      {/* Background RS 5 dark-to-illuminated finale composition */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={ASSETS.images.heroDark}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
          loading="lazy"
          decoding="async"
        />
        <img
          ref={litLayerRef}
          src={ASSETS.images.hero}
          alt="2024 Audi RS 5 Sportback finale composition"
          className="absolute inset-0 h-full w-full object-cover object-[62%_center] will-change-transform"
          style={{ opacity: reducedMotion ? 0.85 : 0.12 }}
          loading="lazy"
          decoding="async"
        />
        {/* Feathered top obsidian dissolve bridging Gallery seamlessly into Finale */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-44 bg-gradient-to-b from-[#050506] via-[#050506]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506]/90 via-[#050506]/40 to-transparent"
        />
      </div>

      {/* Main Closing Statement */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-6 pt-32 pb-16 md:px-12">
        <div ref={contentRef} className="max-w-4xl">
          <div data-finale-fade className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="rs-rhombus inline-block h-3.5 w-2 bg-[#BB0A30]" />
            <span className="text-[11px] font-medium tracking-[0.3em] text-[#9399A1] uppercase">
              2024 Audi RS 5 Sportback · B9.5
            </span>
          </div>

          <h2 className="font-display text-[clamp(3.4rem,10vw,9.5rem)] font-extrabold leading-[0.86] tracking-[-0.015em] text-[#F2F1EE] uppercase">
            <span className="block overflow-hidden">
              <span data-finale-line className="block will-change-transform">
                PERFORMANCE.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-finale-line className="block will-change-transform">
                WITHOUT
              </span>
            </span>
            <span className="block overflow-hidden">
              <span data-finale-line className="block will-change-transform">
                COMPROMISE.
              </span>
            </span>
          </h2>

          <p
            data-finale-fade
            className="mt-6 max-w-xl text-sm leading-relaxed text-[#F2F1EE]/75 md:text-base"
          >
            450 PS. 600 Nm. 2.9-litre twin-turbo V6. Five-door grand touring versatility sharpened
            by Audi Sport engineering.
          </p>

          <div data-finale-fade className="mt-10 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onRestart}
              className="group inline-flex items-center gap-3.5 border border-[#F2F1EE]/30 bg-[#050506]/70 px-7 py-4 text-xs font-medium tracking-[0.24em] text-[#F2F1EE] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#BB0A30] hover:bg-[#BB0A30]"
            >
              <RotateCcw
                className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-rotate-180"
                aria-hidden="true"
              />
              Restart Experience
            </button>

            <span className="text-[11px] tracking-[0.22em] text-[#9399A1] uppercase">
              Daytona Grey Metallic · quattro
            </span>
          </div>
        </div>
      </div>

      {/* Unobtrusive Concept Disclaimer */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] border-t border-white/10 px-6 py-7 md:px-12">
        <div className="flex flex-col justify-between gap-3 text-[11px] leading-relaxed text-[#9399A1]/80 md:flex-row md:items-center">
          <p>
            Independent automotive concept website created for showcase purposes only. Not an
            official Audi website and not affiliated with or endorsed by AUDI AG or Audi Sport GmbH.
          </p>
          <p className="shrink-0 tracking-[0.18em] text-[#9399A1]/65 uppercase">
            RS 5 Sportback · Concept Campaign
          </p>
        </div>
      </div>
    </footer>
  )
}
