import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'

interface CadCompareSliderProps {
  cadSrc: string
  cadAlt: string
  hardwareSrc: string
  hardwareAlt: string
  caption?: string
}

export function CadCompareSlider({
  cadSrc,
  cadAlt,
  hardwareSrc,
  hardwareAlt,
  caption = 'Drag to compare the Siemens NX assembly against the built benchtop prototype.',
}: CadCompareSliderProps) {
  const [position, setPosition] = useState(50)

  return (
    <figure className="flex flex-col">
      <div className="relative aspect-[4/3] w-full select-none overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
        {/* Base Layer: Physical Hardware */}
        <img
          src={hardwareSrc}
          alt={hardwareAlt}
          loading="lazy"
          draggable={false}
          className="absolute inset-0 h-full w-full bg-[#F3F4F6] object-contain"
        />

        {/* Clipped Top Layer: CAD Assembly */}
        <div
          className="absolute inset-0 overflow-hidden bg-white"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={cadSrc}
            alt={cadAlt}
            loading="lazy"
            draggable={false}
            className="h-full w-full bg-white object-contain"
          />
        </div>

        {/* Minimal Corner Labels */}
        <span className="pointer-events-none absolute left-3.5 top-3.5 text-xs font-medium text-[#111827]">
          CAD
        </span>
        <span className="pointer-events-none absolute right-3.5 top-3.5 text-xs font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
          Hardware
        </span>

        {/* Split Line + Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-[1.5px] -translate-x-1/2 bg-[#111827]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#111827] shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        {/* Accessible Native Range Overlay */}
        <input
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare CAD assembly with physical hardware"
          className="compare-range absolute inset-0 z-20 h-full w-full"
        />
      </div>

      <figcaption className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">{caption}</figcaption>
    </figure>
  )
}
