import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { ASSETS } from '../data/assets'
import { PERFORMANCE_METRICS, POWERTRAIN_SPECS } from '../data/specs'

interface PerformanceSectionProps {
  reducedMotion: boolean
}

export function PerformanceSection({ reducedMotion }: PerformanceSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const wheelImageRef = useRef<HTMLImageElement | null>(null)
  const wheelShutterRef = useRef<HTMLDivElement | null>(null)
  const wheelFrameRef = useRef<HTMLDivElement | null>(null)
  const wheelCopyRef = useRef<HTMLDivElement | null>(null)

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section || reducedMotion) return

      // Masked architectural headline line reveal
      gsap.from(section.querySelectorAll('[data-reveal-line]'), {
        yPercent: 110,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: section.querySelector('[data-perf-header]'),
          start: 'top 80%',
          once: true,
        },
      })

      // Laser-drawn horizontal hairline dividers
      section.querySelectorAll<HTMLElement>('[data-draw-rule]').forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: rule,
              start: 'top 85%',
              once: true,
            },
          },
        )
      })

      // Bidirectional scroll-linked GSAP performance counters + crimson telemetry surge bars
      const metricBlocks = section.querySelectorAll<HTMLElement>('[data-metric-block]')
      metricBlocks.forEach((block) => {
        const counterEl = block.querySelector<HTMLElement>('[data-counter]')
        const barEl = block.querySelector<HTMLElement>('[data-metric-bar]')
        if (!counterEl) return

        const targetValue = Number(counterEl.dataset.target ?? '0')
        const decimals = Number(counterEl.dataset.decimals ?? '0')
        const proxy = { val: 0 }

        const formatValue = (val: number) =>
          decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString()

        // Start cleanly at 0 before scrolling into the metric trigger window
        counterEl.textContent = formatValue(0)

        const metricTl = gsap.timeline({
          scrollTrigger: {
            trigger: block,
            start: 'top 90%',
            end: 'top 38%',
            scrub: 0.65,
          },
        })

        metricTl.to(
          proxy,
          {
            val: targetValue,
            ease: 'power2.out',
            duration: 1,
            onUpdate: () => {
              counterEl.textContent = formatValue(proxy.val)
            },
          },
          0,
        )

        if (barEl) {
          metricTl.fromTo(
            barEl,
            { scaleX: 0 },
            { scaleX: 1, ease: 'power2.out', duration: 1 },
            0,
          )
        }
      })

      // Staggered powertrain ledger rows
      gsap.from(section.querySelectorAll('[data-spec-row]'), {
        opacity: 0,
        y: 26,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.querySelector('[data-spec-list]'),
          start: 'top 82%',
          once: true,
        },
      })

      // Dramatic shutter aperture reveal on the wheel & RS braking showcase
      if (wheelShutterRef.current && wheelFrameRef.current) {
        gsap.fromTo(
          wheelShutterRef.current,
          { clipPath: 'inset(10% 4% 10% 4%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: wheelFrameRef.current,
              start: 'top 88%',
              end: 'top 18%',
              scrub: 0.8,
            },
          },
        )
      }

      if (wheelImageRef.current && wheelFrameRef.current) {
        gsap.fromTo(
          wheelImageRef.current,
          { scale: 1.15, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: wheelFrameRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
            },
          },
        )
      }

      if (wheelCopyRef.current) {
        gsap.from(wheelCopyRef.current.children, {
          opacity: 0,
          y: 34,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: wheelCopyRef.current,
            start: 'top 82%',
            once: true,
          },
        })
      }
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  )

  return (
    <section
      id="performance"
      ref={sectionRef}
      aria-label="Performance and Engineering"
      className="relative w-full scroll-mt-20 bg-[#050506]"
    >
      {/* Beat 1: Monumental Powertrain Telemetry */}
      <div className="mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-36">
        <div
          data-perf-header
          className="relative grid grid-cols-1 gap-10 pb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-3">
              <span aria-hidden="true" className="rs-rhombus inline-block h-3 w-1.5 bg-[#BB0A30]" />
              <span className="text-[11px] font-medium tracking-[0.28em] text-[#9399A1] uppercase">
                2.9-Litre V6 Twin-Turbo TFSI
              </span>
            </div>
            <h2 className="font-display text-[clamp(3.2rem,8vw,7.6rem)] font-extrabold leading-[0.88] tracking-[-0.015em] text-[#F2F1EE] uppercase">
              <span className="block overflow-hidden">
                <span data-reveal-line className="block will-change-transform">
                  RELENTLESS
                </span>
              </span>
              <span className="block overflow-hidden">
                <span data-reveal-line className="block will-change-transform">
                  MECHANICAL FORCE.
                </span>
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#9399A1] md:text-base lg:col-span-5 lg:justify-self-end">
            Two turbochargers nestled within the 90-degree V bank shorten gas paths for immediate
            throttle response. Power routes through an eight-speed Tiptronic transmission to
            permanent quattro all-wheel drive.
          </p>

          <div
            data-draw-rule
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-white/15"
          />
        </div>

        {/* Monumental Typographic Figures — scroll-driven counters with RS telemetry bars */}
        <div className="relative grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PERFORMANCE_METRICS.map((metric) => (
            <div
              key={metric.id}
              data-metric-block
              className="flex flex-col justify-between py-12 md:px-8 md:py-16 first:md:pl-0 last:md:pr-0"
            >
              <p className="text-xs font-medium tracking-[0.24em] text-[#9399A1] uppercase">
                {metric.label}
              </p>

              <div className="my-6 flex items-baseline gap-2.5">
                <span
                  data-counter
                  data-target={metric.value}
                  data-decimals={metric.decimals}
                  className="font-display tabular-nums-tight text-[clamp(4.8rem,10vw,8.8rem)] font-extrabold leading-none tracking-[-0.03em] text-[#F2F1EE]"
                >
                  {metric.decimals > 0 ? metric.value.toFixed(metric.decimals) : metric.value}
                </span>
                <span className="font-display text-3xl font-bold tracking-[0.04em] text-[#BB0A30] uppercase md:text-4xl">
                  {metric.unit}
                </span>
              </div>

              <div>
                <div aria-hidden="true" className="mb-3 h-[2px] w-full bg-white/10">
                  <div
                    data-metric-bar
                    className="h-full origin-left bg-[#BB0A30]"
                    style={{ transform: reducedMotion ? 'scaleX(1)' : 'scaleX(0)' }}
                  />
                </div>
                <p className="text-sm text-[#9399A1]">{metric.sublabel}</p>
              </div>
            </div>
          ))}

          <div
            data-draw-rule
            aria-hidden="true"
            className="absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-white/15"
          />
        </div>

        {/* Technical Powertrain Specification Ledger */}
        <div data-spec-list className="divide-y divide-white/10 border-b border-white/10">
          {POWERTRAIN_SPECS.map((spec) => (
            <div
              key={spec.key}
              data-spec-row
              className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:items-baseline md:gap-6 md:py-7"
            >
              <span className="text-xs font-medium tracking-[0.22em] text-[#9399A1] uppercase md:col-span-3">
                {spec.key}
              </span>
              <span className="font-display text-2xl font-bold tracking-[0.02em] text-[#F2F1EE] uppercase md:col-span-4 md:text-3xl">
                {spec.value}
              </span>
              <span className="text-sm text-[#9399A1] md:col-span-5">{spec.detail}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Beat 2: Full-Bleed Shutter-Revealed Braking & Wheel Engineering Showcase */}
      <div
        ref={wheelFrameRef}
        className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-[#050506]"
      >
        <div
          ref={wheelShutterRef}
          className="absolute inset-0 overflow-hidden will-change-[clip-path]"
        >
          <img
            ref={wheelImageRef}
            src={ASSETS.images.wheel}
            alt="20-inch gloss-black Audi RS alloy wheel revealing cross-drilled brake rotor and crimson RS six-piston caliper"
            className="h-full w-full object-cover object-center will-change-transform"
            loading="lazy"
            decoding="async"
          />

          {/* Seamless obsidian feathering top and bottom to eliminate hard section edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 left-0 h-36 bg-gradient-to-b from-[#050506] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-44 bg-gradient-to-t from-[#050506] via-[#050506]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506]/85 via-transparent to-[#050506]/50"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-28 pb-16 md:px-12 md:pb-24">
          <div ref={wheelCopyRef} className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="rs-rhombus inline-block h-3 w-1.5 bg-[#BB0A30]" />
                <span className="text-[11px] font-medium tracking-[0.28em] text-[#F2F1EE]/80 uppercase">
                  Chassis &amp; Braking Hardware
                </span>
              </div>
              <h3 className="font-display text-[clamp(2.8rem,6.5vw,5.8rem)] font-extrabold leading-[0.9] tracking-[-0.015em] text-[#F2F1EE] uppercase">
                STOPPING POWER
                <br />
                BUILT FOR REPEAT ATTACK.
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 border-t border-white/20 pt-6 sm:grid-cols-2 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <p className="font-display text-2xl font-bold tracking-[0.03em] text-[#F2F1EE] uppercase">
                  6-Piston RS Calipers
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F2F1EE]/75">
                  Crimson monobloc calipers clamp perforated, internally ventilated steel rotors for
                  consistent pedal modulation under heavy thermal load.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold tracking-[0.03em] text-[#F2F1EE] uppercase">
                  20&quot; Forged RS Alloys
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F2F1EE]/75">
                  Low-mass milled gloss-black wheels wrapped in high-grip 275/30 performance rubber
                  paired with RS Sport Suspension.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
