import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { CHAPTERS } from '../data/specs'

interface NavigationProps {
  onNavigate: (target: string | number) => void
  scrollProgress: number
  activeChapter: string
}

export function Navigation({ onNavigate, scrollProgress, activeChapter }: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const elevated = scrollProgress > 0.03

  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const handleJump = (id: string) => {
    setMenuOpen(false)
    onNavigate(`#${id}`)
  }

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-500 ${
          elevated
            ? 'bg-[#050506]/75 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Top razor-thin RS red scroll progress bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] bg-white/[0.06]"
        >
          <div
            className="h-full origin-left bg-[#BB0A30]"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>

        <nav
          aria-label="Primary sections"
          className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-6 md:h-20 md:px-12"
        >
          <button
            type="button"
            onClick={() => onNavigate(0)}
            className="group flex items-center gap-2.5 text-left focus-visible:outline-none"
            aria-label="Audi RS 5 Sportback — Return to top"
          >
            <span
              aria-hidden="true"
              className="rs-rhombus inline-block h-4 w-2 bg-[#BB0A30] transition-transform duration-300 group-hover:scale-y-110"
            />
            <span className="font-display text-xl font-bold tracking-[0.12em] text-[#F2F1EE] uppercase">
              RS 5
            </span>
            <span className="hidden text-[11px] tracking-[0.22em] text-[#9399A1] uppercase sm:inline">
              Sportback
            </span>
          </button>

          <ul className="hidden items-center gap-7 lg:flex">
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => handleJump(chapter.id)}
                    className={`group relative py-1 text-xs tracking-[0.18em] uppercase transition-colors duration-300 ${
                      isActive
                        ? 'text-[#F2F1EE]'
                        : 'text-[#9399A1]/80 hover:text-[#F2F1EE]'
                    }`}
                  >
                    {chapter.label}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-[#BB0A30] transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-4">
            <span className="hidden text-[11px] tracking-[0.2em] text-[#9399A1] uppercase md:inline">
              B9.5 · 2024
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="chapter-drawer"
              aria-label={menuOpen ? 'Close chapter menu' : 'Open chapter menu'}
              className="flex h-10 w-10 items-center justify-center border border-white/15 bg-[#050506]/60 text-[#F2F1EE] transition-colors hover:border-[#BB0A30] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile brutalist chapter overlay */}
      {menuOpen && (
        <div
          id="chapter-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Chapter navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#050506]/98 px-6 pt-28 pb-10 backdrop-blur-lg lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {CHAPTERS.map((chapter) => {
              const isActive = activeChapter === chapter.id
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => handleJump(chapter.id)}
                    className="flex w-full items-baseline justify-between py-5 text-left"
                  >
                    <span
                      className={`font-display text-4xl font-bold tracking-[0.04em] uppercase ${
                        isActive ? 'text-[#F2F1EE]' : 'text-[#9399A1]'
                      }`}
                    >
                      {chapter.label}
                    </span>
                    <span className="tabular-nums-tight text-xs tracking-[0.2em] text-[#BB0A30]">
                      {chapter.number}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
          <p className="text-xs tracking-[0.18em] text-[#9399A1] uppercase">
            2024 Audi RS 5 Sportback · Concept Experience
          </p>
        </div>
      )}
    </>
  )
}
