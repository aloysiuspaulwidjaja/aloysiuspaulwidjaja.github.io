import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useLightbox } from '../context/LightboxContext'

export function Lightbox() {
  const { images, currentIndex, isOpen, closeLightbox, nextImage, prevImage } = useLightbox()
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    setZoomed(false)
  }, [currentIndex, isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight' && images.length > 1) nextImage()
      if (e.key === 'ArrowLeft' && images.length > 1) prevImage()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, images.length, closeLightbox, nextImage, prevImage])

  if (!isOpen || images.length === 0) return null

  const current = images[currentIndex]

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#111827]/95 text-white"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={closeLightbox}
    >
      {/* Top Toolbar */}
      <div
        className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-mono text-xs tabular-nums text-white/75">
          {currentIndex + 1} / {images.length}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 font-mono text-xs text-white transition-colors duration-150 hover:bg-white/20"
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          >
            {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            <span>{zoomed ? '1×' : '2×'}</span>
          </button>
          <button
            type="button"
            onClick={closeLightbox}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors duration-150 hover:bg-white/20"
            aria-label="Close lightbox"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prevImage()
            }}
            className="fixed left-3 top-1/2 z-10 -translate-y-1/2 rounded-lg border border-white/20 bg-[#111827]/80 p-2 text-white transition-colors duration-150 hover:bg-white/20 sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <div
          className={`flex items-center justify-center transition-transform duration-200 ${
            zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
          }`}
          onClick={(e) => {
            e.stopPropagation()
            setZoomed((z) => !z)
          }}
        >
          <img
            src={current.src}
            alt={current.alt}
            className={`rounded-lg bg-white object-contain shadow-2xl ${
              zoomed
                ? 'max-h-none max-w-none scale-[1.8] origin-center sm:scale-[2]'
                : 'max-h-[74vh] max-w-[90vw]'
            }`}
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              nextImage()
            }}
            className="fixed right-3 top-1/2 z-10 -translate-y-1/2 rounded-lg border border-white/20 bg-[#111827]/80 p-2 text-white transition-colors duration-150 hover:bg-white/20 sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Natural Caption Bar */}
      <div
        className="border-t border-white/10 bg-[#111827] px-4 py-3 text-center sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="mx-auto max-w-3xl text-sm text-white/90">{current.caption}</p>
        {current.attribution && (
          <p className="mx-auto mt-1 max-w-3xl text-xs italic text-white/60">
            {current.attribution}
          </p>
        )}
      </div>
    </div>
  )
}
