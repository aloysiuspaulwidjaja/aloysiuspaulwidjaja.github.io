import { useEffect } from 'react'
import { X } from 'lucide-react'
import type { ArchiveProject } from '../data/projects'
import { useLightbox } from '../context/LightboxContext'

interface ArchiveModalProps {
  project: ArchiveProject | null
  onClose: () => void
}

export function ArchiveModal({ project, onClose }: ArchiveModalProps) {
  const { openLightbox, isOpen: lightboxOpen } = useLightbox()

  useEffect(() => {
    if (!project) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !lightboxOpen) {
        onClose()
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, lightboxOpen, onClose])

  if (!project) return null

  const lightboxItems = project.images.map((img) => ({
    src: img.src,
    alt: img.alt,
    caption: img.caption,
  }))

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#111827]/50 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="archive-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#0F766E]">
              {project.category} · {project.timeline}
            </p>
            <h3
              id="archive-modal-title"
              className="mt-1 text-xl font-semibold tracking-tight text-[#111827]"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              {project.role} · {project.stage}
              {project.scope ? ` · Scope: ${project.scope}` : ''}
              {project.credential ? ` · ${project.credential}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors duration-150 hover:border-[#D1D5DB] hover:text-[#111827]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-5">
          <p className="max-w-3xl text-sm leading-relaxed text-[#374151]">{project.fullSummary}</p>

          {/* All Verified Gallery Images — Uncropped */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {project.images.map((img, idx) => (
              <figure key={img.src} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => openLightbox(lightboxItems, idx)}
                  className="flex w-full items-center justify-center overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] text-left transition-colors duration-150 group-hover:border-[#D1D5DB]"
                  aria-label={`Zoom image: ${img.caption}`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={`w-full object-contain transition-opacity duration-150 group-hover:opacity-95 ${
                      img.orientation === 'portrait' ? 'max-h-[380px] bg-[#F3F4F6] py-2' : 'aspect-[4/3] bg-white p-1.5'
                    }`}
                  />
                </button>
                <figcaption className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {project.collaborators && project.collaborators.length > 0 && (
            <div className="mt-6 border-t border-[#E5E7EB] pt-4">
              <h4 className="text-xs font-medium text-[#6B7280]">Collaborators</h4>
              <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-1.5 text-xs leading-relaxed text-[#4B5563]">
                {project.collaborators.map((person) => (
                  <li key={`${person.name}-${person.role}`}>
                    <span className="font-medium text-[#111827]">{person.name}</span>
                    <span> — {person.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
