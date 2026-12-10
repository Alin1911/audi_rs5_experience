import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'
import { useScrollVideoScrub } from '../hooks/useScrollVideoScrub'

interface HeroSectionProps {
  reducedMotion: boolean
}

export function HeroSection({ reducedMotion }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const darknessVeilRef = useRef<HTMLDivElement | null>(null)
  const vignetteRef = useRef<HTMLDivElement | null>(null)
  const litFallbackRef = useRef<HTMLImageElement | null>(null)
  const titleGroupRef = useRef<HTMLDivElement | null>(null)
  const subtitleRef = useRef<HTMLParagraphElement | null>(null)
  const scrollCueRef = useRef<HTMLDivElement | null>(null)
  const lightBarRef = useRef<HTMLDivElement | null>(null)

  const { videoRef, isReady, hasError, setProgress } = useScrollVideoScrub({
    enabled: !reducedMotion,
    startRatio: 0,
    endRatio: 0.98,
    minSeekIntervalMs: 26,
  })

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      if (reducedMotion) {
        gsap.set(darknessVeilRef.current, { opacity: 0.1 })
        gsap.set(litFallbackRef.current, { opacity: 1 })
        return
      }

      if (lightBarRef.current) {
        gsap.to(lightBarRef.current, {
          scaleY: 1,
          transformOrigin: 'top center',
          duration: 1.5,
          repeat: -1,
          yoyo: true,
          ease: 'power2.inOut',
        })
      }

      const mm = gsap.matchMedia()

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (context) => {
          const isDesktop = context.conditions?.isDesktop ?? true

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=250%' : '+=160%',
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              onUpdate: (self) => {
                // Complete hero-reveal video scrub by 72%, then hold skylight for match-cut into RS 5 mask
                setProgress(Math.min(1, self.progress / 0.72))
              },
            },
          })

          // Lift opening obsidian darkness smoothly to unveil headlights & vehicle
          tl.to(
            darknessVeilRef.current,
            {
              opacity: 0,
              ease: 'power2.out',
              duration: 0.52,
            },
            0,
          )

          // Crossfade illuminated concrete skylight hero image for exact pixel match-cut into Section 03
          tl.to(
            litFallbackRef.current,
            {
              opacity: 1,
              ease: 'power2.inOut',
              duration: 0.3,
            },
            0.54,
          )

          // Smooth scale glide ending at 1.03 (exact starting scale of LogoMaskTransition!)
          tl.fromTo(
            stageRef.current,
            { scale: 1.1 },
            { scale: 1.03, ease: 'none', duration: 1 },
            0,
          )

          // Fade scroll indicator early once user starts scrolling
          tl.to(
            scrollCueRef.current,
            {
              opacity: 0,
              y: 14,
              duration: 0.14,
              ease: 'power2.out',
            },
            0.03,
          )

          // Gentle mid-scroll elevation of typography
          tl.to(
            titleGroupRef.current,
            {
              y: isDesktop ? -24 : -14,
              duration: 0.45,
              ease: 'power1.out',
            },
            0.18,
          )

          // Cinema match-cut exit: dissolve Hero typography & left shadow veil before entering RS 5 mask
          tl.to(
            titleGroupRef.current,
            {
              y: isDesktop ? -72 : -44,
              opacity: 0,
              duration: 0.22,
              ease: 'power2.in',
            },
            0.76,
          )

          tl.to(
            vignetteRef.current,
            {
              opacity: 0.15,
              duration: 0.24,
              ease: 'power1.inOut',
            },
            0.74,
          )
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion, setProgress] },
  )

  const showVideo = !reducedMotion && !hasError

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Audi RS 5 Sportback Reveal"
      className="relative h-svh w-full overflow-hidden bg-[#050506]"
    >
      {/* Fullscreen visual stage */}
      <div ref={stageRef} className="absolute inset-0 will-change-transform">
        <img
          src={ASSETS.images.heroDark}
          alt="2024 Audi RS 5 Sportback emerging from darkness"
          className="absolute inset-0 h-full w-full object-cover object-[64%_center] md:object-[58%_54%]"
          fetchPriority="high"
          decoding="async"
        />

        {showVideo && (
          <video
            ref={videoRef}
            src={ASSETS.videos.heroReveal}
            poster={ASSETS.images.heroDark}
            muted
            playsInline
            preload="auto"
            disableRemotePlayback
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full object-cover object-[64%_center] transition-opacity duration-500 md:object-[58%_54%] ${
              isReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Illuminated skylight layer aligned identically to LogoMaskTransition */}
        <img
          ref={litFallbackRef}
          src={ASSETS.images.hero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[64%_center] opacity-0 md:object-[58%_54%]"
          decoding="async"
        />

        {/* Opening obsidian veil */}
        <div
          ref={darknessVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#050506]"
          style={{ opacity: reducedMotion ? 0.1 : 0.72 }}
        />

        {/* Directional vignettes that soften during final handoff */}
        <div ref={vignetteRef} aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/85 via-[#050506]/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050506]/80 via-transparent to-[#050506]/35" />
        </div>
      </div>

      {/* Editorial Hero Typography */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-6 pb-20 md:justify-center md:px-12 md:pb-0">
        <div ref={titleGroupRef} className="max-w-2xl will-change-transform">
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="rs-rhombus inline-block h-3.5 w-2 bg-[#BB0A30]"
            />
            <span className="text-[11px] font-medium tracking-[0.28em] text-[#9399A1] uppercase">
              Daytona Grey Metallic · B9.5
            </span>
          </div>

          <h1 className="font-display flex flex-col uppercase leading-[0.86] tracking-[-0.015em] text-[#F2F1EE]">
            <span className="text-[clamp(2.2rem,4.5vw,4rem)] font-semibold tracking-[0.14em] text-[#9399A1]">
              AUDI
            </span>
            <span className="mt-1 text-[clamp(5.2rem,14.5vw,13.5rem)] font-extrabold tracking-[-0.02em] text-[#F2F1EE]">
              RS 5
            </span>
            <span className="mt-1 text-[clamp(2.6rem,6.2vw,5.5rem)] font-bold tracking-[0.04em] text-[#F2F1EE]/95">
              SPORTBACK
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="mt-6 flex items-center gap-4 text-xs font-medium tracking-[0.34em] text-[#F2F1EE]/85 uppercase md:mt-8 md:text-sm"
          >
            <span aria-hidden="true" className="inline-block h-[1px] w-10 bg-[#BB0A30]" />
            ENGINEERED TO EXCITE.
          </p>
        </div>
      </div>

      {/* Minimal animated scroll indicator */}
      <div
        ref={scrollCueRef}
        className="pointer-events-none absolute right-6 bottom-7 left-6 z-10 mx-auto flex max-w-[1600px] items-end justify-between md:right-12 md:bottom-10 md:left-12"
      >
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-[1px] overflow-hidden bg-white/15">
            <div
              ref={lightBarRef}
              className="h-full w-full origin-top scale-y-0 bg-[#BB0A30]"
            />
          </div>
          <span className="text-[10px] font-medium tracking-[0.28em] text-[#9399A1] uppercase">
            Scroll to illuminate
          </span>
        </div>

        <span className="hidden tabular-nums-tight text-[11px] tracking-[0.2em] text-[#9399A1]/80 uppercase sm:inline">
          2.9 TFSI · 450 PS · quattro
        </span>
      </div>
    </section>
  )
}
