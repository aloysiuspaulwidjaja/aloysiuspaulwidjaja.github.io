import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { FlagshipProject } from '../data/projects'

interface BentoProjectCardProps {
  project: FlagshipProject
  featured?: boolean
}

export function BentoProjectCard({ project, featured = false }: BentoProjectCardProps) {
  const [hovered, setHovered] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (hovered) {
      video.currentTime = 0
      const playPromise = video.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {})
      }
    } else {
      video.pause()
    }
  }, [hovered])

  return (
    <Link
      to={project.route}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_6px_24px_rgba(17,24,39,0.05)] transition-all duration-200 ease-out hover:-translate-y-[3px] hover:border-[#D1D5DB] hover:shadow-[0_14px_34px_rgba(17,24,39,0.1)]"
    >
      {/* Generous Media Preview (Zero Corner Badges) */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] ${
          project.thumbnailBg ?? 'bg-white'
        }`}
      >
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          loading="lazy"
          className={`h-full w-full transition-all duration-300 ease-out group-hover:scale-[1.02] ${
            project.thumbnailFit === 'cover'
              ? `object-cover ${project.thumbnailPosition ?? 'object-center'}`
              : 'object-contain p-3'
          } ${hovered && project.hoverVideo ? 'opacity-0' : 'opacity-100'}`}
        />

        {project.hoverVideo && (
          <video
            ref={videoRef}
            src={project.hoverVideo}
            loop
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full transition-opacity duration-200 ease-out ${
              project.hoverVideoFit === 'cover'
                ? 'bg-[#E5E7EB] object-cover'
                : 'bg-white object-contain'
            } ${hovered ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          />
        )}
      </div>

      {/* Crisp Editorial Body (Zero KPI Footers) */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium text-[#0F766E]">{project.category}</p>
        <h3
          className={`mt-1.5 font-semibold leading-snug tracking-tight text-[#111827] transition-colors duration-150 group-hover:text-[#0F766E] ${
            featured ? 'text-[19px]' : 'text-[17px]'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{project.description}</p>

        <div className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-medium text-[#111827] transition-colors duration-150 group-hover:text-[#0F766E]">
          <span>View project</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  )
}
