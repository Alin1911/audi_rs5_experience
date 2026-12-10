import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'

interface LogoMaskTransitionProps {
  reducedMotion: boolean
}

const RS5_CUTOUT_PATH = [
  'M -2 -2 H 1202 V 677 H -2 Z',
  'M 195 195 L 273 195 L 219 480 L 141 480 Z',
  'M 303 195 H 459 C 503 195 527 220 527 268 V 310 C 527 346 509 370 477 379 L 533 480 H 451 L 402 384 H 377 V 480 H 303 Z',
  'M 377 257 V 322 H 437 C 448 322 455 314 455 301 V 278 C 455 265 448 257 437 257 Z',
  'M 547 244 C 547 212 569 195 609 195 H 737 V 261 H 621 V 296 H 699 C 737 296 757 316 757 354 V 431 C 757 463 735 480 695 480 H 547 V 414 H 681 V 376 H 599 C 565 376 547 357 547 322 Z',
  'M 823 195 H 1049 V 262 H 897 V 304 H 997 C 1037 304 1059 325 1059 364 V 429 C 1059 463 1035 480 993 480 H 819 V 414 H 983 V 368 H 823 Z',
].join(' ')

export function LogoMaskTransition({ reducedMotion }: LogoMaskTransitionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const bgImageRef = useRef<HTMLImageElement | null>(null)
  const maskLayerRef = useRef<HTMLDivElement | null>(null)
  const maskStageRef = useRef<HTMLDivElement | null>(null)
  const rhombusAccentRef = useRef<SVGPolygonElement | null>(null)
  const captionRef = useRef<HTMLDivElement | null>(null)
  const exitCurtainRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      if (reducedMotion) {
        gsap.set(maskLayerRef.current, { opacity: 1 })
        gsap.set(maskStageRef.current, { scale: 1 })
        gsap.set(captionRef.current, { opacity: 1, y: 0 })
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
          const openScale = isDesktop ? 22 : 34

          gsap.set(maskStageRef.current, {
            scale: openScale,
            transformOrigin: '54% 50%',
          })
          gsap.set(maskLayerRef.current, { opacity: 0 })
          gsap.set(captionRef.current, { opacity: 0, y: 18 })
          gsap.set(exitCurtainRef.current, { opacity: 0 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: isDesktop ? '+=250%' : '+=175%',
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
            },
          })

          // Match Hero's ending scale (1.03) and glide seamlessly inward
          tl.fromTo(
            bgImageRef.current,
            { scale: 1.03, xPercent: 0 },
            { scale: 1.16, xPercent: -2.2, ease: 'none', duration: 1 },
            0,
          )

          // Phase 1 (0.00 -> 0.40): Fullscreen image contracts smoothly into the monumental RS 5 cutout
          tl.to(
            maskLayerRef.current,
            { opacity: 1, duration: 0.09, ease: 'power1.out' },
            0,
          )
          tl.to(
            maskStageRef.current,
            {
              scale: 1,
              duration: 0.4,
              ease: 'power3.inOut',
            },
            0,
          )

          // Phase 2 (0.36 -> 0.58): Dramatic hold on the illuminated RS 5 silhouette
          tl.to(
            rhombusAccentRef.current,
            {
              opacity: 0.72,
              duration: 0.14,
              ease: 'power2.out',
            },
            0.34,
          )
          tl.to(
            captionRef.current,
            {
              opacity: 1,
              y: 0,
              duration: 0.14,
              ease: 'power2.out',
            },
            0.38,
          )

          // Clear caption and crimson rhombus glaze before diving through
          tl.to(
            [captionRef.current, rhombusAccentRef.current],
            {
              opacity: 0,
              duration: 0.1,
              ease: 'power2.in',
            },
            0.57,
          )

          // Phase 3 (0.58 -> 0.94): Fly straight through the S aperture, then dip into obsidian dissolve for Exterior
          tl.to(
            maskStageRef.current,
            {
              scale: openScale,
              duration: 0.34,
              ease: 'power3.in',
            },
            0.58,
          )
          tl.to(
            maskLayerRef.current,
            {
              opacity: 0,
              duration: 0.08,
              ease: 'power1.in',
            },
            0.86,
          )
          tl.to(
            exitCurtainRef.current,
            {
              opacity: 0.92,
              duration: 0.16,
              ease: 'power2.inOut',
            },
            0.84,
          )
        },
      )

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="rs5-monogram"
      ref={sectionRef}
      aria-label="RS 5 Typographic Mask Reveal"
      className="relative h-svh w-full overflow-hidden bg-[#050506]"
    >
      {/* Fullscreen illuminated automotive imagery matching Hero's exact framing */}
      <img
        ref={bgImageRef}
        src={ASSETS.images.hero}
        alt="2024 Audi RS 5 Sportback illuminated inside concrete gallery"
        className="absolute inset-0 h-full w-full object-cover object-[64%_center] will-change-transform md:object-[58%_54%]"
        decoding="async"
      />

      {/* Feathered top edge for seamless entry from Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-20 bg-gradient-to-b from-[#050506]/45 to-transparent"
      />

      {/* Deep obsidian cinema dissolve handoff into Exterior */}
      <div
        ref={exitCurtainRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#050506] opacity-0"
      />

      {/* Obsidian architectural matte with centered 16:9 vector RS 5 aperture + seamless framing panels */}
      <div
        ref={maskLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div ref={maskStageRef} className="flex h-full w-full flex-col">
          <div className="min-h-0 flex-1 bg-[#050506]" />

          <div className="flex w-full shrink-0 items-stretch">
            <div className="min-w-0 flex-1 bg-[#050506]" />

            <div className="relative -m-[1px] aspect-[16/9] w-[min(100vw,177.78svh)] shrink-0">
              <svg
                viewBox="0 0 1200 675"
                preserveAspectRatio="xMidYMid meet"
                className="block h-full w-full"
              >
                <path d={RS5_CUTOUT_PATH} fill="#050506" fillRule="evenodd" />

                <polygon
                  ref={rhombusAccentRef}
                  points="195,195 273,195 219,480 141,480"
                  fill="#BB0A30"
                  opacity={reducedMotion ? 0.55 : 0}
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1 bg-[#050506]" />
          </div>

          <div className="min-h-0 flex-1 bg-[#050506]" />
        </div>
      </div>

      {/* Editorial caption during held RS 5 silhouette */}
      <div
        ref={captionRef}
        className="pointer-events-none absolute right-6 bottom-12 left-6 z-20 mx-auto flex max-w-[1600px] flex-col items-center justify-center text-center md:bottom-16"
      >
        <p className="text-[11px] font-medium tracking-[0.34em] text-[#9399A1] uppercase">
          Audi Sport GmbH · Neckarsulm
        </p>
        <p className="mt-2 font-display text-lg tracking-[0.18em] text-[#F2F1EE]/90 uppercase md:text-xl">
          Five-Door Silhouette. Uncompromised RS Widebody.
        </p>
      </div>
    </section>
  )
}
