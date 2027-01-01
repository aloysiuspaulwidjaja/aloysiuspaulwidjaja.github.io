import { Expand } from 'lucide-react'
import { useLightbox, type LightboxImage } from '../context/LightboxContext'

interface FigureProps {
  src: string
  alt: string
  caption: string
  attribution?: string
  fit?: 'contain' | 'cover'
  aspectClass?: string
  naturalHeight?: boolean
  bgClass?: string
  gallery?: LightboxImage[]
  galleryIndex?: number
}

export function Figure({
  src,
  alt,
  caption,
  attribution,
  fit = 'contain',
  aspectClass,
  naturalHeight = false,
  bgClass = 'bg-white',
  gallery,
  galleryIndex = 0,
}: FigureProps) {
  const { openLightbox } = useLightbox()

  const handleOpen = () => {
    if (gallery && gallery.length > 0) {
      openLightbox(gallery, galleryIndex)
    } else {
      openLightbox([{ src, alt, caption, attribution }], 0)
    }
  }

  return (
    <figure className="group flex flex-col">
      <button
        type="button"
        onClick={handleOpen}
        className={`relative block w-full overflow-hidden rounded-xl border border-[#E5E7EB] ${bgClass} ${aspectClass ?? ''} transition-colors duration-150 group-hover:border-[#D1D5DB]`}
        aria-label={`Open full-size image: ${caption}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full transition-opacity duration-150 group-hover:opacity-95 ${
            aspectClass ? 'h-full' : naturalHeight ? 'h-auto' : 'max-h-[540px]'
          } ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
        />
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white/95 px-2 py-1 text-[11px] font-medium text-[#111827] opacity-0 shadow-xs transition-opacity duration-150 group-hover:opacity-100">
          <Expand className="h-3 w-3" />
          <span>Zoom</span>
        </span>
      </button>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
        <span>{caption}</span>
        {attribution && (
          <span className="mt-0.5 block text-[11px] italic text-[#6B7280]">{attribution}</span>
        )}
      </figcaption>
    </figure>
  )
}
