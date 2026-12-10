import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'
import { useScrollVideoScrub } from '../hooks/useScrollVideoScrub'

interface InteriorSectionProps {
  reducedMotion: boolean
}

const COCKPIT_DETAILS = [
  {
    title: 'Matte Carbon Twill',
    description:
      'Woven carbon-fiber inlays sweep horizontally across the instrument panel and center console, echoing the structural tension of the exterior.',
  },
  {
    title: 'RS Sport Seats',
    description:
      'Deeply bolstered Fine Nappa leather and Dinamica microfiber seats finished with crimson honeycomb stitching and embossed RS emblems.',
  },
  {
    title: 'Driver-Focused Cockpit',
    description:
      'Alcantara-wrapped steering wheel with direct RS Mode engagement, framing Audi Virtual Cockpit Plus with motorsport runway telemetry.',
  },
] as const

export function InteriorSection({ reducedMotion }: InteriorSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const cinemaStageRef = useRef<HTMLDivElement | null>(null)
  const entranceVeilRef = useRef<HTMLDivElement | null>(null)
  const exitVeilRef = useRef<HTMLDivElement | null>(null)
  const headlineBlockRef = useRef<HTMLDivElement | null>(null)
  const stillLayerRef = useRef<HTMLDivElement | null>(null)
  const stillImageRef = useRef<HTMLImageElement | null>(null)

  const { videoRef, isReady, hasError, setProgress } = useScrollVideoScrub({
    enabled: !reducedMotion,
    startRatio: 0,
    endRatio: 0.99,
    minSeekIntervalMs: 28,
  })

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      if (reducedMotion) {
        gsap.set([entranceVeilRef.current, exitVeilRef.current], { opacity: 0 })
        return
      }

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const isDesktop = context.conditions?.isDesktop ?? true

          gsap.set(entranceVeilRef.current, { opacity: 0.88 })
          gsap.set(exitVeilRef.current, { opacity: 0 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: cinemaStageRef.current,
              start: 'top top',
              end: isDesktop ? '+=215%' : '+=150%',
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              onUpdate: (self) => {
                setProgress(self.progress)
              },
            },
          })

          // Smooth obsidian entrance lift from Performance wheel showcase
          tl.to(
            entranceVeilRef.current,
            { opacity: 0, duration: 0.16, ease: 'power2.out' },
            0,
          )

          tl.fromTo(
            cinemaStageRef.current?.querySelector('[data-interior-media]') ?? null,
            { scale: 1.1 },
            { scale: 1.0, ease: 'none', duration: 1 },
            0,
          )

          tl.fromTo(
            headlineBlockRef.current,
            { y: 48, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.24, ease: 'power3.out' },
            0.08,
          )

          // Graceful dissolve back into obsidian before Craftsmanship plate
          tl.to(
            headlineBlockRef.current,
            { y: -32, opacity: 0.15, duration: 0.16, ease: 'power2.in' },
            0.84,
          )
          tl.to(
            exitVeilRef.current,
            { opacity: 0.94, duration: 0.18, ease: 'power2.inOut' },
            0.82,
          )
        },
      )

      // Curtain clip-path wipe & parallax de-zoom on Craftsmanship detail plate
      if (stillLayerRef.current && stillImageRef.current) {
        gsap.fromTo(
          stillLayerRef.current,
          { clipPath: 'inset(14% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stillLayerRef.current,
              start: 'top 86%',
              once: true,
            },
          },
        )

        gsap.fromTo(
          stillImageRef.current,
          { scale: 1.14, yPercent: -6 },
          {
            scale: 1.01,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: stillLayerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        )
      }

      gsap.from(section.querySelectorAll('[data-cockpit-item]'), {
        opacity: 0,
        y: 34,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.querySelector('[data-cockpit-grid]'),
          start: 'top 82%',
          once: true,
        },
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, setProgress] },
  )

  const showVideo = !reducedMotion && !hasError

  return (
    <section
      id="interior"
      ref={sectionRef}
      aria-label="Interior Craftsmanship"
      className="relative w-full bg-[#050506]"
    >
      {/* Part 1: Fullscreen Pinned Cockpit Video Experience */}
      <div
        ref={cinemaStageRef}
        className="relative h-svh w-full overflow-hidden bg-[#050506]"
      >
        <div data-interior-media className="absolute inset-0 will-change-transform">
          <img
            src={ASSETS.images.interior}
            alt="2024 Audi RS 5 Sportback interior cockpit"
            className="absolute inset-0 h-full w-full object-cover object-center"
            loading="lazy"
            decoding="async"
          />

          {showVideo && (
            <video
              ref={videoRef}
              src={ASSETS.videos.interior}
              poster={ASSETS.images.interior}
              muted
              playsInline
              preload="auto"
              disableRemotePlayback
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
                isReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Subtle crimson ambient glow echoing interior door lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_55%,rgba(187,10,48,0.18),transparent_58%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/25 to-[#050506]/55"
          />
        </div>

        {/* Seamless entrance and exit obsidian cinema veils */}
        <div
          ref={entranceVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-[#050506]"
        />
        <div
          ref={exitVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 bg-[#050506] opacity-0"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-16 md:px-12 md:pb-24">
          <div ref={headlineBlockRef} className="max-w-3xl will-change-transform">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="rs-rhombus inline-block h-3 w-1.5 bg-[#BB0A30]" />
              <span className="text-[11px] font-medium tracking-[0.28em] text-[#F2F1EE]/80 uppercase">
                Interior Architecture
              </span>
            </div>
            <h2 className="font-display text-[clamp(3.3rem,9.2vw,8.8rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[#F2F1EE] uppercase">
              COMMAND
              <br />
              EVERY DETAIL.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F2F1EE]/80 md:text-base">
              Every surface within reach is angled toward the driver. Tactile carbon fiber,
              microfiber grip, and restrained red contour light turn the cabin into a precision
              instrument.
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Layered Parallax Still & Staggered Craftsmanship Narrative */}
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div
            ref={stillLayerRef}
            className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#0D0F11] will-change-[clip-path] lg:col-span-7"
          >
            <img
              ref={stillImageRef}
              src={ASSETS.images.interior}
              alt="Detailed view of Audi RS 5 Sportback carbon twill dashboard, Alcantara steering wheel, and red-stitched RS sport seats"
              className="h-full w-full object-cover object-center will-change-transform"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div
            data-cockpit-grid
            className="flex flex-col divide-y divide-white/10 border-y border-white/10 lg:col-span-5"
          >
            {COCKPIT_DETAILS.map((item, idx) => (
              <div key={item.title} data-cockpit-item className="py-7 first:pt-6 last:pb-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-3xl font-bold tracking-[0.02em] text-[#F2F1EE] uppercase">
                    {item.title}
                  </h3>
                  <span className="tabular-nums-tight text-xs tracking-[0.2em] text-[#BB0A30]">
                    0{idx + 1}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#9399A1]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
