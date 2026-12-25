import { createContext, useCallback, useContext, useState, type ReactNode } from 'react'

export interface LightboxImage {
  src: string
  alt: string
  caption: string
  attribution?: string
}

interface LightboxContextValue {
  images: LightboxImage[]
  currentIndex: number
  isOpen: boolean
  openLightbox: (images: LightboxImage[], startIndex?: number) => void
  closeLightbox: () => void
  nextImage: () => void
  prevImage: () => void
}

const LightboxContext = createContext<LightboxContextValue | null>(null)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [images, setImages] = useState<LightboxImage[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const openLightbox = useCallback((items: LightboxImage[], startIndex = 0) => {
    setImages(items)
    setCurrentIndex(Math.max(0, Math.min(startIndex, items.length - 1)))
    setIsOpen(true)
  }, [])

  const closeLightbox = useCallback(() => {
    setIsOpen(false)
  }, [])

  const nextImage = useCallback(() => {
    setCurrentIndex((prev) => (images.length > 0 ? (prev + 1) % images.length : 0))
  }, [images.length])

  const prevImage = useCallback(() => {
    setCurrentIndex((prev) =>
      images.length > 0 ? (prev - 1 + images.length) % images.length : 0,
    )
  }, [images.length])

  return (
    <LightboxContext.Provider
      value={{ images, currentIndex, isOpen, openLightbox, closeLightbox, nextImage, prevImage }}
    >
      {children}
    </LightboxContext.Provider>
  )
}

export function useLightbox() {
  const ctx = useContext(LightboxContext)
  if (!ctx) {
    throw new Error('useLightbox must be used inside LightboxProvider')
  }
  return ctx
}
