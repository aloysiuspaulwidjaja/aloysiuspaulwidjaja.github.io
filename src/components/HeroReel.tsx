import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Copy, Download } from 'lucide-react'
import { PROFILE } from '../data/profile'
import { HERO_STAGE_ITEMS } from '../data/projects'

export function HeroReel() {
  const [activeId, setActiveId] = useState<'hem' | 'creep' | 'levity'>('hem')
  const [copied, setCopied] = useState(false)
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({})

  useEffect(() => {
    HERO_STAGE_ITEMS.forEach((item) => {
      const video = videoRefs.current[item.id]
      if (!video) return
      if (item.id === activeId) {
        video.currentTime = 0
        const playPromise = video.play()
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {})
        }
      } else {
        video.pause()
      }
    })
  }, [activeId])

  const activeItem =
    HERO_STAGE_ITEMS.find((item) => item.id === activeId) ?? HERO_STAGE_ITEMS[0]

  const scrollToProjects = () => {
    const el = document.getElementById('section-projects')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const textarea = document.createElement('textarea')
      textarea.value = PROFILE.email
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section className="relative flex min-h-[calc(100vh-64px)] w-full items-center overflow-hidden bg-[#0B0F17] py-12 lg:py-16">
      {/* Static Machine-Shop Background + Directional Dark Slate Gradient Scrim */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0B0F17]">
        <img
          src="/hero-lab-bg.webp"
          alt=""
          aria-hidden="true"
          className="h-full w-full scale-105 object-cover object-[center_45%] opacity-45 blur-[5px] grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F17]/85 via-[#0B0F17]/50 to-[#0B0F17]/30" />
      </div>

      {/* Balanced 2-Column Split Layout */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column */}
        <div className="lg:col-span-5">
          <h1 className="text-[28px] font-bold leading-[1.1] tracking-tight text-white sm:whitespace-nowrap sm:text-4xl xl:text-[2.65rem]">
            {PROFILE.name}
          </h1>

          <p className="mt-3 text-[15px] font-medium text-white/95 lg:whitespace-nowrap lg:text-[16px]">
            {PROFILE.role}
          </p>

          <p className="mt-1.5 text-sm font-medium text-teal-400">{PROFILE.subfield}</p>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {PROFILE.tagline}
          </p>

          {/* Clean Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-medium text-[#111827] shadow-sm transition-colors duration-150 hover:bg-[#F3F4F6]"
            >
              <span>View Projects</span>
            </button>

            <a
              href={PROFILE.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white/95 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
            >
              GitHub
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white/95 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
            >
              LinkedIn
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm font-medium text-white/95 backdrop-blur-sm transition-colors duration-150 hover:bg-white/20"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-teal-300" />
                  <span className="text-teal-200">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Crisp White Interactive Video Card */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-white/15 bg-[#FFFFFF] shadow-2xl">
            {/* Top Tab Pills */}
            <div
              className="flex flex-wrap items-center gap-1 border-b border-[#E5E7EB] bg-[#FAFAFA] p-2 sm:flex-nowrap"
              role="tablist"
              aria-label="Featured hardware reel"
            >
              {HERO_STAGE_ITEMS.map((item) => {
                const isActive = item.id === activeId
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`whitespace-nowrap rounded-lg px-2 py-1.5 text-[11px] font-medium transition-colors duration-150 xl:px-2.5 xl:text-xs ${
                      isActive
                        ? 'bg-[#111827] text-white'
                        : 'text-[#4B5563] hover:bg-[#E5E7EB]/60 hover:text-[#111827]'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                )
              })}
            </div>

            {/* Fixed 16:9 Viewport — All 3 Videos Permanently Mounted, Zero Poster, Opacity Crossfade */}
            <div className="relative aspect-video w-full overflow-hidden bg-white">
              {HERO_STAGE_ITEMS.map((item) => {
                const isActive = item.id === activeId
                return (
                  <video
                    key={item.id}
                    ref={(el) => {
                      videoRefs.current[item.id] = el
                    }}
                    src={item.videoSrc}
                    autoPlay={isActive}
                    loop
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden={!isActive}
                    className={`absolute inset-0 h-full w-full transition-opacity duration-300 ease-out ${
                      item.videoFit === 'contain'
                        ? 'bg-[#FFFFFF] object-contain'
                        : 'bg-[#0B0F17] object-cover'
                    } ${isActive ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                  />
                )
              })}
            </div>

            {/* Bottom Caption Bar */}
            <div className="flex min-h-[64px] flex-col justify-center gap-2 border-t border-[#E5E7EB] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <p className="text-[13px] leading-snug text-[#4B5563]">{activeItem.caption}</p>
              <Link
                to={activeItem.route}
                className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#0F766E] transition-colors duration-150 hover:text-[#115E59]"
              >
                <span>View project</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
