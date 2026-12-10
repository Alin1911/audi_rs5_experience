import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'

interface RearSectionProps {
  reducedMotion: boolean
}

export function RearSection({ reducedMotion }: RearSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const revealWrapRef = useRef<HTMLDivElement | null>(null)
  const imageRef = useRef<HTMLImageElement | null>(null)
  const glowRef = useRef<HTMLDivElement | null>(null)
  const copyRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || reducedMotion) return

      // Smooth architectural clip-path reveal on entry
      if (revealWrapRef.current) {
        gsap.fromTo(
          revealWrapRef.current,
          { clipPath: 'inset(10% 4% 10% 4%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'top 15%',
              scrub: 0.7,
            },
          },
        )
      }

      // Subtle vertical parallax + depth scale across full section traverse
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.13, yPercent: -5 },
          {
            scale: 1.01,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        )
      }

      // Restrained tail-light crimson bloom rising as section centers
      if (glowRef.current) {
        gsap.fromTo(
          glowRef.current,
          { opacity: 0.15 },
          {
            opacity: 0.75,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'center center',
              scrub: 0.6,
            },
          },
        )
      }

      if (copyRef.current) {
        gsap.from(copyRef.current.children, {
          opacity: 0,
          y: 34,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: copyRef.current,
            start: 'top 80%',
            once: true,
          },
        })
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="rear"
      ref={sectionRef}
      aria-label="Rear Design"
      className="relative flex min-h-svh w-full scroll-mt-20 items-center overflow-hidden bg-[#050506]"
    >
      {/* Revealed fullscreen rear composition */}
      <div
        ref={revealWrapRef}
        className="absolute inset-0 overflow-hidden will-change-[clip-path]"
      >
        <img
          ref={imageRef}
          src={ASSETS.images.rear}
          alt="Three-quarter rear perspective of the 2024 Audi RS 5 Sportback showing glowing LED tail lights and dual oval exhausts"
          className="h-full w-full object-cover object-[68%_56%] will-change-transform md:object-[62%_56%]"
          loading="lazy"
          decoding="async"
        />

        {/* Restrained crimson reflection accent echoing the rear LED tail lights */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_78%,rgba(187,10,48,0.28),transparent_48%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#050506]/45 md:bg-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506]/92 via-[#050506]/50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/50"
        />
      </div>

      {/* Editorial Rear Narrative — positioned in left architectural concrete negative space */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-28 md:px-12 md:py-36">
        <div ref={copyRef} className="max-w-xl">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="rs-rhombus inline-block h-3 w-1.5 bg-[#BB0A30]" />
            <span className="text-[11px] font-medium tracking-[0.28em] text-[#F2F1EE]/80 uppercase">
              Rear Architecture
            </span>
          </div>

          <h2 className="font-display text-[clamp(3.4rem,9vw,8.4rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[#F2F1EE] uppercase">
            IMPOSSIBLE
            <br />
            TO IGNORE.
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-[#F2F1EE]/80 md:text-base">
            Broad quattro shoulders taper into a razor-edged fastback decklid, anchored by a gloss
            black RS diffuser and signature large oval exhaust outlets. Sharp crimson LED blades
            leave an unmistakable trail across asphalt and concrete alike.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#BB0A30] uppercase">
                Exhaust System
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F2F1EE]">
                Dual large oval RS sport tailpipes
              </p>
            </div>
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#BB0A30] uppercase">
                Aerodynamics
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#F2F1EE]">
                Black rear lip spoiler &amp; vertical diffuser fins
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
