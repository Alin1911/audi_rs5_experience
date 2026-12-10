import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'
import { useScrollVideoScrub } from '../hooks/useScrollVideoScrub'

interface ExteriorSectionProps {
  reducedMotion: boolean
}

export function ExteriorSection({ reducedMotion }: ExteriorSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const entranceVeilRef = useRef<HTMLDivElement | null>(null)
  const exitVeilRef = useRef<HTMLDivElement | null>(null)
  const topRuleRef = useRef<HTMLDivElement | null>(null)
  const phaseOneRef = useRef<HTMLDivElement | null>(null)
  const phaseTwoRef = useRef<HTMLDivElement | null>(null)
  const specStripRef = useRef<HTMLDivElement | null>(null)
  const scrubTrackRef = useRef<HTMLDivElement | null>(null)

  const { videoRef, isReady, hasError, setProgress } = useScrollVideoScrub({
    enabled: !reducedMotion,
    startRatio: 0,
    endRatio: 0.99,
    minSeekIntervalMs: 26,
  })

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      if (reducedMotion) {
        gsap.set([phaseOneRef.current, phaseTwoRef.current, specStripRef.current], {
          opacity: 1,
          y: 0,
        })
        gsap.set(entranceVeilRef.current, { opacity: 0 })
        gsap.set(topRuleRef.current, { scaleX: 1 })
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

          gsap.set(entranceVeilRef.current, { opacity: 0.9 })
          gsap.set(exitVeilRef.current, { opacity: 0 })
          gsap.set(topRuleRef.current, { scaleX: 0 })
          gsap.set(phaseOneRef.current, { opacity: 0, y: 44 })
          gsap.set(phaseTwoRef.current, { opacity: 0, y: 52 })
          gsap.set(specStripRef.current, { opacity: 0, y: 24 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=300%' : '+=195%',
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              onUpdate: (self) => {
                setProgress(self.progress)
                if (scrubTrackRef.current) {
                  scrubTrackRef.current.style.transform = `scaleX(${self.progress})`
                }
              },
            },
          })

          // Lift matching obsidian curtain from LogoMaskTransition seamlessly
          tl.to(
            entranceVeilRef.current,
            { opacity: 0, duration: 0.14, ease: 'power2.out' },
            0,
          )

          // Architectural hairline draws smoothly left to right
          tl.to(
            topRuleRef.current,
            { scaleX: 1, duration: 0.16, ease: 'power3.out' },
            0.03,
          )

          // Gentle architectural camera drift
          tl.fromTo(
            stageRef.current,
            { scale: 1.08 },
            { scale: 1.0, ease: 'none', duration: 1 },
            0,
          )

          // Beat 1: SCULPTED BY PERFORMANCE.
          tl.to(
            phaseOneRef.current,
            { opacity: 1, y: 0, duration: 0.14, ease: 'power3.out' },
            0.08,
          )
          tl.to(
            phaseOneRef.current,
            { opacity: 0, y: -38, duration: 0.12, ease: 'power2.in' },
            0.36,
          )

          // Beat 2: DESIGNED TO DOMINATE.
          tl.to(
            phaseTwoRef.current,
            { opacity: 1, y: 0, duration: 0.15, ease: 'power3.out' },
            0.48,
          )
          tl.to(
            specStripRef.current,
            { opacity: 1, y: 0, duration: 0.16, ease: 'power2.out' },
            0.58,
          )

          // Graceful cinema dissolve into pure obsidian before Performance chapter
          tl.to(
            [phaseTwoRef.current, specStripRef.current],
            { opacity: 0.12, y: -26, duration: 0.14, ease: 'power2.in' },
            0.85,
          )
          tl.to(
            exitVeilRef.current,
            { opacity: 0.96, duration: 0.16, ease: 'power2.inOut' },
            0.84,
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
      id="exterior"
      ref={sectionRef}
      aria-label="Exterior Design"
      className="relative h-svh w-full overflow-hidden bg-[#050506]"
    >
      {/* Fullscreen video + high-res fallback stage */}
      <div ref={stageRef} className="absolute inset-0 will-change-transform">
        <img
          src={ASSETS.images.hero}
          alt="2024 Audi RS 5 Sportback exterior profile in Daytona Grey"
          className="absolute inset-0 h-full w-full object-cover object-center"
          decoding="async"
        />

        {showVideo && (
          <video
            ref={videoRef}
            src={ASSETS.videos.exterior}
            poster={ASSETS.images.hero}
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

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506]/90 via-[#050506]/25 to-[#050506]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506]/75 via-transparent to-[#050506]/35"
        />
      </div>

      {/* Seamless entry & exit obsidian cinema dissolves */}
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

      {/* Content overlay */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-between px-6 pt-24 pb-10 md:px-12 md:pt-28 md:pb-14">
        <div className="relative pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="rs-rhombus inline-block h-3 w-1.5 bg-[#BB0A30]" />
              <span className="text-[11px] font-medium tracking-[0.28em] text-[#9399A1] uppercase">
                Exterior Architecture
              </span>
            </div>
            <span className="hidden text-[11px] tracking-[0.22em] text-[#9399A1] uppercase sm:inline">
              Widened RS Track · Black Optics
            </span>
          </div>
          <div
            ref={topRuleRef}
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-white/15"
          />
        </div>

        {/* Center editorial headlines */}
        <div className="relative flex flex-1 items-center">
          <div
            ref={phaseOneRef}
            className={`${
              reducedMotion ? 'relative mb-8' : 'absolute inset-x-0'
            } max-w-4xl will-change-transform`}
          >
            <h2 className="font-display text-[clamp(3.2rem,9.5vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[#F2F1EE] uppercase">
              SCULPTED BY
              <br />
              PERFORMANCE.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#F2F1EE]/80 md:text-base">
              Flared quattro blisters widen the B9.5 stance by 15 millimetres per side, framing a
              flatter, broader honeycomb Singleframe grille inspired by the original Audi Sport
              quattro.
            </p>
          </div>

          <div
            ref={phaseTwoRef}
            className={`${
              reducedMotion ? 'relative' : 'absolute inset-x-0'
            } max-w-4xl will-change-transform`}
          >
            <h2 className="font-display text-[clamp(3.2rem,9.5vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[#F2F1EE] uppercase">
              DESIGNED TO
              <br />
              DOMINATE.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#F2F1EE]/80 md:text-base">
              Frameless Sportback doors meet a taut coupe roofline, functional aerodynamic air
              curtains, and darkened Matrix LED optics engineered for relentless road presence.
            </p>
          </div>
        </div>

        {/* Bottom architectural detail strip + film scrub rail */}
        <div ref={specStripRef} className="will-change-transform">
          <div className="grid grid-cols-1 gap-4 border-t border-white/15 pt-5 sm:grid-cols-3 md:gap-8">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#9399A1] uppercase">
                Front Fascia
              </p>
              <p className="mt-1 text-sm font-medium text-[#F2F1EE]">
                Gloss-black honeycomb Singleframe &amp; triple air vents
              </p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#9399A1] uppercase">
                Lighting
              </p>
              <p className="mt-1 text-sm font-medium text-[#F2F1EE]">
                Darkened Matrix LED headlamps with dynamic signature
              </p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#9399A1] uppercase">
                Silhouette
              </p>
              <p className="mt-1 text-sm font-medium text-[#F2F1EE]">
                Five-door Sportback fastback with widened RS wheel arches
              </p>
            </div>
          </div>

          {!reducedMotion && (
            <div className="mt-5 flex items-center gap-4">
              <span className="text-[10px] tracking-[0.26em] text-[#9399A1] uppercase">
                Exterior Sequence
              </span>
              <div className="h-[2px] flex-1 bg-white/15">
                <div
                  ref={scrubTrackRef}
                  className="h-full origin-left scale-x-0 bg-[#BB0A30]"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
