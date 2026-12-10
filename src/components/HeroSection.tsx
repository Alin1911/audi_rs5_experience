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
        gsap.set(darknessVeilRef.current, { opacity: 0.15 })
        gsap.set(litFallbackRef.current, { opacity: 1 })
        return
      }

      // Subtle continuous scroll-cue breathing line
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
              end: isDesktop ? '+=230%' : '+=150%',
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
              onUpdate: (self) => {
                // Complete the hero-reveal video scrub by 82% of hero scroll, then hold on lit skylight
                setProgress(Math.min(1, self.progress / 0.82))
              },
            },
          })

          // Lift the opening obsidian darkness rapidly to unveil the illuminated RS 5
          tl.to(
            darknessVeilRef.current,
            {
              opacity: 0,
              ease: 'power2.out',
              duration: 0.62,
            },
            0,
          )

          // Crossfade illuminated concrete skylight hero image over the final beat for a dramatic match cut into Section 03
          tl.to(
            litFallbackRef.current,
            {
              opacity: 1,
              ease: 'power2.inOut',
              duration: 0.34,
            },
            0.64,
          )

          // Subtle cinematic zoom into the architectural hall
          tl.fromTo(
            stageRef.current,
            { scale: 1.06 },
            { scale: 1, ease: 'none', duration: 1 },
            0,
          )

          // Fade scroll indicator out early once user begins scrolling
          tl.to(
            scrollCueRef.current,
            {
              opacity: 0,
              y: 12,
              duration: 0.18,
              ease: 'power2.out',
            },
            0.04,
          )

          // Elevate and resolve typography gently toward the end of hero pin
          tl.to(
            titleGroupRef.current,
            {
              y: isDesktop ? -34 : -20,
              opacity: 0.92,
              duration: 0.7,
              ease: 'power1.out',
            },
            0.25,
          )

          tl.to(
            subtitleRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.35,
              ease: 'power2.out',
            },
            0.18,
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
        {/* Base dark still frame (instantaneous paint, zero black flash) */}
        <img
          src={ASSETS.images.heroDark}
          alt="2024 Audi RS 5 Sportback emerging from darkness"
          className="absolute inset-0 h-full w-full object-cover object-[66%_center] md:object-[60%_center]"
          fetchPriority="high"
          decoding="async"
        />

        {/* Scroll-linked reveal video */}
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
            className={`absolute inset-0 h-full w-full object-cover object-[66%_center] transition-opacity duration-500 md:object-[60%_center] ${
              isReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Illuminated studio skylight finale layer (match-cut aligned with hero-dark and Section 03) */}
        <img
          ref={litFallbackRef}
          src={ASSETS.images.hero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[66%_center] opacity-0 md:object-[60%_center]"
          decoding="async"
        />

        {/* Opening obsidian veil that lifts as user scrolls */}
        <div
          ref={darknessVeilRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#050506]"
          style={{ opacity: reducedMotion ? 0.15 : 0.72 }}
        />

        {/* Directional architectural vignette to keep left typography razor-legible */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506]/85 via-[#050506]/20 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/80 via-transparent to-[#050506]/35"
        />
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
